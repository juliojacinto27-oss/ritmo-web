import type { MetadataRoute } from "next";
import { getPublishedSite } from "@/lib/data";
import { SITE_URL } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getPublishedSite();
  const updated = site.published_at ? new Date(site.published_at) : undefined;
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("/", 1),
    page("/servicios", 0.9),
    page("/paquetes", 0.9),
    page("/portafolio", 0.7),
    page("/cotizar", 0.8),
    ...site.services.map((s) => page(`/servicios/${s.slug}`, 0.8)),
    ...site.portfolio.filter((p) => !p.is_example).map((p) => page(`/portafolio/${p.slug}`, 0.6)),
    page("/aviso-de-privacidad", 0.2),
  ];
}
