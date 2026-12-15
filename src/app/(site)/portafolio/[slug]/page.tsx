import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedSite, getSite } from "@/lib/data";
import { mediaUrl } from "@/lib/env";
import type { PortfolioImage } from "@/lib/types";
import { PhoneFrame } from "@/components/mockups/Devices";
import { MockupScreen } from "@/components/mockups/Demos";
import { coverImage } from "@/components/sections/Portfolio";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/site/Icon";
import { PageHero } from "@/components/site/PageHero";

// Las páginas de cada caso/servicio se generan completas (sin streaming, para no
// mover el diseño al cargar). Una dirección nueva se arma al momento de visitarla.
export const instant = false;

export async function generateStaticParams() {
  const site = await getPublishedSite();
  return site.portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portafolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSite();
  const p = site.portfolio.find((x) => x.slug === slug);
  if (!p) return { title: "Caso no encontrado" };
  const cover = coverImage(p);
  const title = `${p.title}${p.service_name ? `: ${p.service_name}` : ""}`;
  return {
    title,
    description: p.summary || undefined,
    alternates: { canonical: `/portafolio/${p.slug}` },
    openGraph: { title, description: p.summary || undefined, ...(cover ? { images: [{ url: mediaUrl(cover.path)! }] } : {}) },
    ...(p.is_example ? { robots: { index: false, follow: true } } : {}),
  };
}

const KIND_LABEL: Record<PortfolioImage["kind"], string> = {
  antes: "Antes",
  despues: "Después",
  movil: "En celular",
  escritorio: "En computadora",
  otra: "",
};

function Img({ img, title, priority }: { img: PortfolioImage; title: string; priority?: boolean }) {
  const label = KIND_LABEL[img.kind];
  return (
    <figure className="overflow-hidden rounded-3xl border border-linea bg-white">
      <div className={`relative ${img.kind === "movil" ? "aspect-[9/16]" : "aspect-[16/10]"} bg-nube`}>
        <Image
          src={mediaUrl(img.path)!}
          alt={img.alt || `${title}${label ? ` (${label.toLowerCase()})` : ""}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
      </div>
      {label && <figcaption className="px-5 py-3 text-sm font-semibold text-pizarra">{label}</figcaption>}
    </figure>
  );
}

async function CaseDetail({ params }: { params: PageProps<"/portafolio/[slug]">["params"] }) {
  const { slug } = await params;
  const site = await getSite();
  const p = site.portfolio.find((x) => x.slug === slug);
  if (!p) notFound();
  const before = p.images.filter((i) => i.kind === "antes");
  const after = p.images.filter((i) => i.kind === "despues");
  const rest = p.images.filter((i) => i.kind !== "antes" && i.kind !== "despues");

  return (
    <>
      <PageHero
        eyebrow={[p.industry, p.city].filter(Boolean).join(" · ")}
        title={p.title}
        subtitle={p.summary}
        crumbs={[
          { href: "/portafolio", label: "Portafolio" },
          { href: `/portafolio/${p.slug}`, label: p.title },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {p.is_example && (
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wide text-tinta uppercase">Ejemplo ilustrativo</span>
          )}
          {p.service_name &&
            (p.service_slug ? (
              <Link href={`/servicios/${p.service_slug}`} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white hover:border-cian">
                {p.service_name}
              </Link>
            ) : (
              <span className="rounded-full border border-white/20 px-3 py-1 text-sm text-white">{p.service_name}</span>
            ))}
          {p.client_url && (
            <a href={p.client_url} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-10 px-5 text-sm" data-track="client_site_click" data-item={p.title}>
              Ver la página del cliente <Icon name="external" className="size-4" />
            </a>
          )}
        </div>
      </PageHero>

      <section className="bg-nube py-16 sm:py-20">
        <div className="container-rw space-y-12">
          {p.images.length === 0 && (
            <div className="grid place-items-center rounded-3xl bg-tinta py-12">
              <PhoneFrame label={`Vista de ejemplo de ${p.title}`}>
                <MockupScreen kind={p.mockup ?? "pro"} />
              </PhoneFrame>
            </div>
          )}

          {(before.length > 0 || after.length > 0) && (
            <div>
              <h2 className="text-2xl font-bold">Antes y después</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {[...before, ...after].map((img, i) => (
                  <Img key={img.path} img={img} title={p.title} priority={i === 0} />
                ))}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold">Capturas</h2>
              <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((img, i) => (
                  <Img key={img.path} img={img} title={p.title} priority={i === 0 && !before.length && !after.length} />
                ))}
              </div>
            </div>
          )}

          {(p.challenge || p.solution) && (
            <div className="grid gap-6 md:grid-cols-2">
              {p.challenge && (
                <div className="card p-7">
                  <h2 className="text-xl font-bold">El reto</h2>
                  <p className="mt-3 leading-relaxed whitespace-pre-line text-pizarra">{p.challenge}</p>
                </div>
              )}
              {p.solution && (
                <div className="card p-7">
                  <h2 className="text-xl font-bold">Lo que hicimos</h2>
                  <p className="mt-3 leading-relaxed whitespace-pre-line text-pizarra">{p.solution}</p>
                </div>
              )}
            </div>
          )}

          {p.testimonial && (
            <figure className="card p-8">
              <blockquote className="font-display text-2xl leading-snug font-medium">“{p.testimonial.quote}”</blockquote>
              <figcaption className="mt-4 text-pizarra">
                <strong className="text-tinta">{p.testimonial.author_name}</strong>
                {p.testimonial.business_name && ` · ${p.testimonial.business_name}`}
              </figcaption>
            </figure>
          )}
        </div>
      </section>
      <CtaBand site={site} title="¿Quieres algo así para tu negocio?" />
    </>
  );
}

export default function CasePage(props: PageProps<"/portafolio/[slug]">) {
  return (
    <CaseDetail params={props.params} />
  );
}
