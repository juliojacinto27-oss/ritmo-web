import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { hasSupabase } from "@/lib/env";
import { createAdminClient, hasServiceRole } from "@/lib/supabase/admin";

const MIN_FILL_MS = 2500; // menos tiempo que esto = probablemente un robot
const LIMIT_SHORT = { count: 3, minutes: 10 };
const LIMIT_DAY = { count: 10, minutes: 60 * 24 };

const ok = () => NextResponse.json({ ok: true });

export async function POST(req: NextRequest) {
  // Solo aceptamos envíos desde nuestro propio sitio.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Origen no permitido" }, { status: 403 });
  }

  const raw = await req.json().catch(() => null);
  if (!raw || JSON.stringify(raw).length > 8000) {
    return NextResponse.json({ ok: false, error: "Solicitud inválida" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Revisa los datos", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) },
      { status: 422 },
    );
  }
  const lead = parsed.data;

  // Antispam silencioso: respondemos "ok" pero no guardamos nada.
  if (lead.website) return ok();
  if (lead.started_at && Date.now() - lead.started_at < MIN_FILL_MS) return ok();

  if (!hasSupabase() || !hasServiceRole()) {
    console.info("[ritmo] Prospecto recibido (Supabase no configurado, no se guardó):", lead.name, lead.city);
    return ok();
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "desconocida";
  const salt = process.env.LEADS_HASH_SALT ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  const ipHash = createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);

  const db = createAdminClient();
  for (const lim of [LIMIT_SHORT, LIMIT_DAY]) {
    const since = new Date(Date.now() - lim.minutes * 60_000).toISOString();
    const { count } = await db
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if ((count ?? 0) >= lim.count) {
      return NextResponse.json({ ok: false, error: "Demasiados envíos. Intenta más tarde." }, { status: 429 });
    }
  }

  const { error } = await db.from("leads").insert({
    source: lead.source,
    name: lead.name,
    business_name: lead.business_name || null,
    industry: lead.industry || null,
    city: lead.city || null,
    phone: lead.phone || null,
    needs: lead.needs,
    has_photos: lead.has_photos || null,
    has_prices: lead.has_prices || null,
    message: lead.message || null,
    consent: lead.consent,
    ip_hash: ipHash,
    user_agent: (req.headers.get("user-agent") ?? "").slice(0, 300),
  });

  if (error) {
    console.error("[ritmo] No se pudo guardar el prospecto:", error.message);
    return NextResponse.json({ ok: false, error: "No se pudo guardar" }, { status: 500 });
  }
  return ok();
}
