import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedSite, getSite } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import { formatPrice } from "@/lib/format";
import { serviceMessage } from "@/lib/whatsapp";
import { PortfolioCard } from "@/components/sections/Portfolio";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/site/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { WaButton } from "@/components/site/WaButton";

// Las páginas de cada caso/servicio se generan completas (sin streaming, para no
// mover el diseño al cargar). Una dirección nueva se arma al momento de visitarla.
export const instant = false;

export async function generateStaticParams() {
  const site = await getPublishedSite();
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSite();
  const s = site.services.find((x) => x.slug === slug);
  if (!s) return { title: "Servicio no encontrado" };
  return {
    title: s.seo_title || s.name,
    description: s.seo_description || s.short_description || s.solves || undefined,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: s.seo_title || s.name, description: s.seo_description || undefined, url: `/servicios/${s.slug}` },
  };
}

async function ServiceDetail({ params }: { params: PageProps<"/servicios/[slug]">["params"] }) {
  const { slug } = await params;
  const site = await getSite();
  const s = site.services.find((x) => x.slug === slug);
  if (!s) notFound();
  const cases = site.portfolio.filter((p) => p.service_id === s.id).slice(0, 3);
  const others = site.services.filter((x) => x.id !== s.id).slice(0, 4);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.description || s.solves,
          serviceType: s.name,
          areaServed: [{ "@type": "City", name: "Lázaro Cárdenas" }, { "@type": "Country", name: "México" }],
          provider: { "@id": `${SITE_URL}/#negocio`, "@type": "ProfessionalService", name: "Ritmo Web", url: SITE_URL },
          ...(s.price_from != null
            ? { offers: { "@type": "Offer", price: s.price_from, priceCurrency: "MXN", url: `${SITE_URL}/servicios/${s.slug}` } }
            : {}),
        }}
      />
      <PageHero
        eyebrow="Servicio"
        title={s.name}
        subtitle={s.short_description}
        crumbs={[
          { href: "/servicios", label: "Servicios" },
          { href: `/servicios/${s.slug}`, label: s.name },
        ]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WaButton number={site.settings.whatsapp} message={serviceMessage(s.name)} location="servicio" item={s.name}>
            Cotizar este servicio
          </WaButton>
          {s.price_from != null && <p className="text-niebla">Desde <strong className="text-white">{formatPrice(s.price_from)} MXN</strong></p>}
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-rw grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">¿En qué te ayuda?</h2>
            {s.description && <p className="mt-4 text-lg leading-relaxed whitespace-pre-line text-pizarra">{s.description}</p>}
          </div>
          <div className="space-y-4">
            {s.solves && (
              <div className="card p-6">
                <p className="flex items-center gap-2 font-display font-semibold">
                  <Icon name="check" className="size-5 text-pulso-dark" /> Qué resuelve
                </p>
                <p className="mt-2 leading-relaxed text-pizarra">{s.solves}</p>
              </div>
            )}
            {s.ideal_for && (
              <div className="card p-6">
                <p className="flex items-center gap-2 font-display font-semibold">
                  <Icon name="star" className="size-5 text-pulso-dark" /> Ideal para
                </p>
                <p className="mt-2 leading-relaxed text-pizarra">{s.ideal_for}</p>
              </div>
            )}
            <Link href="/#paquetes" className="btn-ghost w-full">
              Ver paquetes y precios <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="bg-nube py-16 sm:py-20">
          <div className="container-rw">
            <h2 className="text-3xl font-bold">Casos con este servicio</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <PortfolioCard key={c.id} item={c} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-white pt-16">
        <div className="container-rw">
          <h2 className="text-2xl font-bold">Otros servicios</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={`/servicios/${o.slug}`} className="inline-flex items-center gap-2 rounded-full border border-linea px-4 py-2.5 text-sm font-medium hover:border-pulso-dark hover:text-pulso-dark">
                  <Icon name={o.icon} className="size-4" /> {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand site={site} message={serviceMessage(s.name)} />
    </>
  );
}

export default function ServicePage(props: PageProps<"/servicios/[slug]">) {
  return (
    <ServiceDetail params={props.params} />
  );
}
