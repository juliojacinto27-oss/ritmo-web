import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { hasSupabase } from "./env";
import { mergeContent } from "./content-schema";
import { SEED } from "./seed";
import { createPublicClient } from "./supabase/public";
import { createAdminClient, hasServiceRole } from "./supabase/admin";
import type { Site, SiteData } from "./types";

export const SITE_TAG = "site";

function normalize(raw: Partial<SiteData> | null | undefined): SiteData {
  const d = raw ?? {};
  const num = (v: unknown) => (v == null || v === "" ? null : Number(v));
  return {
    settings: { ...SEED.settings, ...(d.settings ?? {}) },
    content: mergeContent(d.content),
    faqs: d.faqs ?? [],
    banner: d.banner ?? null,
    services: (d.services ?? []).map((s) => ({ ...s, price_from: num(s.price_from) })),
    packages: (d.packages ?? []).map((p) => ({
      ...p,
      regular_price: num(p.regular_price),
      promo_price: num(p.promo_price),
      features: p.features ?? [],
    })),
    addons: (d.addons ?? []).map((a) => ({ ...a, price: num(a.price) })),
    testimonials: d.testimonials ?? [],
    portfolio: (d.portfolio ?? []).map((p) => ({ ...p, images: p.images ?? [] })),
    published_at: d.published_at ?? null,
  };
}

async function readPublished(): Promise<SiteData> {
  if (!hasSupabase()) return SEED;
  const { data, error } = await createPublicClient()
    .from("site_snapshots")
    .select("data")
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error("[ritmo] No se pudo leer la versión publicada:", error.message);
    return SEED;
  }
  return (data?.data as SiteData) ?? SEED;
}

async function readDraft(): Promise<SiteData> {
  if (!hasSupabase() || !hasServiceRole()) return readPublished();
  const { data, error } = await createAdminClient().rpc("build_site_data");
  if (error) {
    console.error("[ritmo] No se pudo armar la vista previa:", error.message);
    return readPublished();
  }
  return data as SiteData;
}

/**
 * Datos del sitio público. Se guardan en caché y se renuevan al presionar
 * "Publicar" en el panel (o cada hora, para que las promociones con fecha
 * de fin se apaguen solas). En vista previa se lee el contenido en edición.
 */
export async function getSite(): Promise<Site> {
  "use cache";
  cacheTag(SITE_TAG);
  cacheLife("hours");
  const { isEnabled } = await draftMode();
  const data = normalize(isEnabled ? await readDraft() : await readPublished());
  return { ...data, now: Date.now(), isPreview: isEnabled };
}

/** Solo lo publicado (para generateStaticParams y sitemap). */
export async function getPublishedSite(): Promise<Site> {
  "use cache";
  cacheTag(SITE_TAG);
  cacheLife("hours");
  return { ...normalize(await readPublished()), now: Date.now(), isPreview: false };
}

export function text(site: Site, section: string, field: string): string {
  const v = site.content[section]?.[field];
  return typeof v === "string" ? v : "";
}

export function list(site: Site, section: string, field: string): Array<Record<string, string>> {
  const v = site.content[section]?.[field];
  return Array.isArray(v) ? v : [];
}
