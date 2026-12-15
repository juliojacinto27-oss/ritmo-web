import type { Metadata } from "next";
import { getSite, text } from "@/lib/data";
import { PortfolioCard } from "@/components/sections/Portfolio";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Portafolio de páginas web para negocios",
  description: "Casos de páginas web, catálogos digitales, menús QR y agendas de citas para negocios en Lázaro Cárdenas y México.",
  alternates: { canonical: "/portafolio" },
};

export default async function PortafolioPage() {
  const site = await getSite();
  return (
    <>
      <PageHero
        eyebrow={text(site, "portfolio", "eyebrow")}
        title={text(site, "portfolio", "title")}
        subtitle={text(site, "portfolio", "subtitle")}
        crumbs={[{ href: "/portafolio", label: "Portafolio" }]}
      />
      <section className="bg-nube py-16 sm:py-20">
        <div className="container-rw">
          {site.portfolio.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {site.portfolio.map((p) => (
                <PortfolioCard key={p.id} item={p} headingLevel="h2" />
              ))}
            </ul>
          ) : (
            <p className="text-center text-pizarra">Muy pronto compartiremos nuestros proyectos.</p>
          )}
        </div>
      </section>
      <CtaBand site={site} title="¿Quieres que tu negocio sea el próximo caso?" />
    </>
  );
}
