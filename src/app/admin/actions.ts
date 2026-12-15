"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { assertRole } from "@/lib/auth";
import { bannerSchema, settingsSchema, SLUG_TABLES, TABLES, type TableName } from "@/lib/admin-schemas";
import { CONTENT_SCHEMA } from "@/lib/content-schema";
import { MEDIA_BUCKET, SITE_URL } from "@/lib/env";
import { slugify } from "@/lib/format";
import { SITE_TAG } from "@/lib/data";
import { LEAD_STATUSES } from "@/lib/leads";
import { createAdminClient, hasServiceRole } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/server";

export type ActionResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const fail = (e: unknown): { ok: false; error: string } => {
  if (e instanceof z.ZodError) return { ok: false, error: e.issues.map((i) => i.message).join(" · ") };
  const msg = e instanceof Error ? e.message : String(e);
  if (/duplicate key.*slug/i.test(msg)) return { ok: false, error: "Ya existe otro elemento con esa dirección (slug). Cámbiala." };
  if (/row-level security|permission denied/i.test(msg)) return { ok: false, error: "No tienes permiso para hacer este cambio." };
  return { ok: false, error: msg || "Algo salió mal" };
};

function tableConfig(table: string) {
  if (!(table in TABLES)) throw new Error("Tabla no permitida");
  return TABLES[table as TableName];
}

/* ------------------------------ Filas genéricas ------------------------------ */

export async function saveRow(table: TableName, id: string | null, values: Record<string, unknown>): Promise<ActionResult<{ id: string }>> {
  try {
    const cfg = tableConfig(table);
    await assertRole(cfg.role);
    const data = cfg.schema.parse(values) as Record<string, unknown>;
    const slugFrom = SLUG_TABLES[table];
    if (slugFrom && "slug" in data && !data.slug) data.slug = slugify(String(data[slugFrom] ?? "")) || `elemento-${Date.now()}`;

    const db = await createSessionClient();
    if (id) {
      const { error } = await db.from(table).update(data).eq("id", id);
      if (error) throw error;
      refresh();
      return { ok: true, data: { id } };
    }
    const { data: last } = await db.from(table).select("sort_order").order("sort_order", { ascending: false }).limit(1).maybeSingle();
    const { data: row, error } = await db
      .from(table)
      .insert({ ...data, sort_order: (last?.sort_order ?? 0) + 1 })
      .select("id")
      .single();
    if (error) throw error;
    refresh();
    return { ok: true, data: { id: row.id as string } };
  } catch (e) {
    return fail(e);
  }
}

export async function setVisible(table: TableName, id: string, visible: boolean): Promise<ActionResult> {
  try {
    const cfg = tableConfig(table);
    await assertRole(cfg.role);
    const db = await createSessionClient();
    const { error } = await db.from(table).update({ is_visible: visible }).eq("id", id);
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteRow(table: TableName, id: string): Promise<ActionResult> {
  try {
    const cfg = tableConfig(table);
    await assertRole(cfg.role);
    const db = await createSessionClient();
    // Borra también las imágenes guardadas
    const paths: string[] = [];
    if (table === "portfolio_items") {
      const { data } = await db.from("portfolio_images").select("path").eq("item_id", id);
      paths.push(...(data ?? []).map((r) => r.path as string));
    } else if (table === "portfolio_images" || table === "testimonials") {
      const { data } = await db.from(table).select(table === "testimonials" ? "photo_path" : "path").eq("id", id).maybeSingle();
      const p = (data as Record<string, string | null> | null)?.[table === "testimonials" ? "photo_path" : "path"];
      if (p) paths.push(p);
    }
    const { error } = await db.from(table).delete().eq("id", id);
    if (error) throw error;
    if (paths.length) await db.storage.from(MEDIA_BUCKET).remove(paths);
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function reorderRows(table: TableName, ids: string[]): Promise<ActionResult> {
  try {
    const cfg = tableConfig(table);
    await assertRole(cfg.role);
    const parsed = z.array(z.uuid()).max(500).parse(ids);
    const db = await createSessionClient();
    const results = await Promise.all(parsed.map((id, i) => db.from(table).update({ sort_order: i + 1 }).eq("id", id)));
    const err = results.find((r) => r.error)?.error;
    if (err) throw err;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------ Portafolio: imágenes ------------------------------ */

export async function addPortfolioImage(itemId: string, path: string, kind: string, alt: string): Promise<ActionResult> {
  try {
    await assertRole("staff");
    const data = z
      .object({
        item_id: z.uuid(),
        path: z.string().regex(/^[a-z0-9/_-]+\.(webp|jpg|jpeg|png)$/i, "Ruta de imagen inválida"),
        kind: z.enum(["antes", "despues", "movil", "escritorio", "otra"]),
        alt: z.string().trim().max(200),
      })
      .parse({ item_id: itemId, path, kind, alt });
    const db = await createSessionClient();
    const { data: last } = await db
      .from("portfolio_images")
      .select("sort_order")
      .eq("item_id", itemId)
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();
    const { error } = await db.from("portfolio_images").insert({ ...data, sort_order: (last?.sort_order ?? 0) + 1 });
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function removeMedia(path: string): Promise<ActionResult> {
  try {
    await assertRole("staff");
    const db = await createSessionClient();
    await db.storage.from(MEDIA_BUCKET).remove([path]);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------ Textos, banner y ajustes ------------------------------ */

export async function saveContent(key: string, values: Record<string, unknown>): Promise<ActionResult> {
  try {
    await assertRole("staff");
    const section = CONTENT_SCHEMA.find((s) => s.key === key);
    if (!section) throw new Error("Sección desconocida");
    const data: Record<string, unknown> = {};
    for (const f of section.fields) {
      const v = values[f.name];
      if (f.type === "list") {
        const items = Array.isArray(v) ? v : [];
        data[f.name] = items.slice(0, 20).map((it) => {
          const row: Record<string, string> = {};
          for (const sub of f.itemFields) row[sub.name] = String((it as Record<string, unknown>)?.[sub.name] ?? "").trim().slice(0, 1000);
          return row;
        });
      } else {
        data[f.name] = String(v ?? "").trim().slice(0, f.type === "textarea" ? 1500 : 200);
      }
    }
    const db = await createSessionClient();
    const { error } = await db.from("site_content").upsert({ key, data });
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function saveBanner(values: Record<string, unknown>): Promise<ActionResult> {
  try {
    await assertRole("staff");
    const data = bannerSchema.parse(values);
    if (data.is_active && !data.message) throw new Error("Escribe el mensaje del banner para activarlo");
    const db = await createSessionClient();
    const { error } = await db.from("promo_banner").upsert({ id: 1, ...data });
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function saveSettings(values: Record<string, unknown>): Promise<ActionResult> {
  try {
    await assertRole("admin");
    const data = settingsSchema.parse(values);
    const db = await createSessionClient();
    const { error } = await db.from("site_settings").upsert({ id: 1, ...data });
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------ Publicar ------------------------------ */

export async function publishSite(): Promise<ActionResult<{ at: string }>> {
  try {
    await assertRole("staff");
    const db = await createSessionClient();
    const { error } = await db.rpc("publish_site");
    if (error) throw error;
    updateTag(SITE_TAG);
    return { ok: true, data: { at: new Date().toISOString() } };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------ Prospectos ------------------------------ */

export async function updateLead(id: string, values: { status?: string; notes?: string }): Promise<ActionResult> {
  try {
    await assertRole("admin");
    const data = z
      .object({
        status: z.enum(LEAD_STATUSES.map((s) => s.value) as [string, ...string[]]).optional(),
        notes: z.string().max(4000).optional(),
      })
      .parse(values);
    const db = await createSessionClient();
    const { error } = await db.from("leads").update(data).eq("id", z.uuid().parse(id));
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteLead(id: string): Promise<ActionResult> {
  try {
    await assertRole("admin");
    const db = await createSessionClient();
    const { error } = await db.from("leads").delete().eq("id", z.uuid().parse(id));
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/* ------------------------------ Usuarios ------------------------------ */

export async function inviteUser(email: string, role: "admin" | "editor"): Promise<ActionResult> {
  try {
    const me = await assertRole("admin");
    if (!hasServiceRole()) throw new Error("Falta configurar SUPABASE_SERVICE_ROLE_KEY en el servidor.");
    const parsed = z.object({ email: z.email({ message: "Correo inválido" }), role: z.enum(["admin", "editor"]) }).parse({ email: email.trim().toLowerCase(), role });
    const admin = createAdminClient();
    const { data, error } = await admin.auth.admin.inviteUserByEmail(parsed.email, {
      redirectTo: `${SITE_URL}/auth/confirm?next=/admin/nueva-contrasena`,
    });
    if (error) throw error;
    const { error: pErr } = await admin.from("profiles").upsert({ id: data.user.id, email: parsed.email, role: parsed.role });
    if (pErr) throw pErr;
    void me;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function setUserRole(id: string, role: "admin" | "editor" | null): Promise<ActionResult> {
  try {
    const me = await assertRole("admin");
    if (id === me.id && role !== "admin") throw new Error("No puedes quitarte a ti mismo el rol de Administrador.");
    const db = await createSessionClient();
    const { error } = await db.from("profiles").update({ role }).eq("id", z.uuid().parse(id));
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteUser(id: string): Promise<ActionResult> {
  try {
    const me = await assertRole("admin");
    if (id === me.id) throw new Error("No puedes eliminar tu propia cuenta.");
    if (!hasServiceRole()) throw new Error("Falta configurar SUPABASE_SERVICE_ROLE_KEY en el servidor.");
    const { error } = await createAdminClient().auth.admin.deleteUser(z.uuid().parse(id));
    if (error) throw error;
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
