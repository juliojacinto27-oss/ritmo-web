import Link from "next/link";
import type { Service, Site } from "@/lib/types";
import { text } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";

export function ServiceCard({ s, headingLevel = "h3" }: { s: Service; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <li className="card group relative flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-pulso/40 hover:shadow-[0_20px_40px_-24px_rgba(47,85,224,0.45)]">
      <span className="grid size-12 place-items-center rounded-2xl bg-pulso/10 text-pulso-dark">
        <Icon name={s.icon} className="size-6" />
      </span>
      <H className="mt-5 text-xl font-semibold text-tinta">
        <Link href={`/servicios/${s.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
          {s.name}
        </Link>
      </H>
      {s.solves && <p className="mt-2 leading-relaxed text-pizarra">{s.solves}</p>}
      {s.ideal_for && (
        <p className="mt-4 text-sm text-pizarra">
          <span className="font-semibold text-tinta">Ideal para: </span>
          {s.ideal_for}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between pt-5 text-sm">
        {s.price_from != null ? (
          <span className="font-semibold text-tinta">Desde {formatPrice(s.price_from)}</span>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1 font-semibold text-pulso-dark">
          Ver más <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </li>
  );
}

export function Services({ site }: { site: Site }) {
  if (!site.services.length) return null;
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="cv-auto bg-white py-20 sm:py-24">
      <div className="container-rw">
        <SectionHeading
          id="servicios-title"
          eyebrow={text(site, "services", "eyebrow")}
          title={text(site, "services", "title")}
          subtitle={text(site, "services", "subtitle")}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}
