import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem, Site } from "@/lib/types";
import { text } from "@/lib/data";
import { mediaUrl } from "@/lib/env";
import { PhoneFrame } from "@/components/mockups/Devices";
import { MockupScreen } from "@/components/mockups/Demos";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";

export function coverImage(item: PortfolioItem) {
  const order = ["despues", "escritorio", "movil", "otra", "antes"];
  return [...item.images].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind))[0] ?? null;
}

export function PortfolioCard({ item, headingLevel = "h3" }: { item: PortfolioItem; headingLevel?: "h2" | "h3" }) {
  const cover = coverImage(item);
  const H = headingLevel;
  return (
    <li className="card group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-tinta">
        {cover ? (
          <Image
            src={mediaUrl(cover.path)!}
            alt={cover.alt || `Página de ${item.title}`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-noche to-tinta">
            <div className="absolute top-7 left-1/2 origin-top -translate-x-1/2 scale-[0.62] transition duration-500 group-hover:-translate-y-2">
              <PhoneFrame label={`Vista de ejemplo de ${item.title}`}>
                <MockupScreen kind={item.mockup ?? "pro"} />
              </PhoneFrame>
            </div>
          </div>
        )}
        {item.is_example && (
          <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-tinta uppercase">
            Ejemplo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-medium text-pizarra">
          {[item.industry, item.city].filter(Boolean).join(" · ")}
        </p>
        <H className="mt-1.5 text-xl font-semibold">
          <Link href={`/portafolio/${item.slug}`} className="after:absolute after:inset-0">
            {item.title}
          </Link>
        </H>
        {item.service_name && (
          <p className="mt-3 inline-flex w-fit rounded-full bg-pulso-dark/10 px-3 py-1 text-xs font-semibold text-pulso-dark">
            {item.service_name}
          </p>
        )}
        {item.summary && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-pizarra">{item.summary}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-pulso-dark">
          Ver caso <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </li>
  );
}

export function Portfolio({ site }: { site: Site }) {
  const featured = site.portfolio.filter((p) => p.is_featured);
  const items = (featured.length ? featured : site.portfolio).slice(0, 6);
  if (!items.length) return null;
  return (
    <section id="portafolio" aria-labelledby="portafolio-title" className="cv-auto bg-nube py-20 sm:py-24">
      <div className="container-rw">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="portafolio-title"
            eyebrow={text(site, "portfolio", "eyebrow")}
            title={text(site, "portfolio", "title")}
            subtitle={text(site, "portfolio", "subtitle")}
          />
          <Link href="/portafolio" className="btn-ghost shrink-0">
            Ver todo el portafolio <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <PortfolioCard key={it.id} item={it} />
          ))}
        </ul>
      </div>
    </section>
  );
}
