import type { Metadata } from "next";
import { getSite, text } from "@/lib/data";
import { ServiceCard } from "@/components/sections/Services";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Servicios: páginas web, catálogos digitales y menús QR",
  description:
    "Páginas web para negocios, catálogo digital para WhatsApp, menú digital QR, tienda en línea, agenda de citas, landing pages y etiquetas NFC para reseñas en Google.",
  alternates: { canonical: "/servicios" },
};

export default async function ServiciosPage() {
  const site = await getSite();
  return (
    <>
      <PageHero
        eyebrow={text(site, "services", "eyebrow")}
        title={text(site, "services", "title")}
        subtitle={text(site, "services", "subtitle")}
        crumbs={[{ href: "/servicios", label: "Servicios" }]}
      />
      <section className="bg-nube py-16 sm:py-20">
        <ul className="container-rw grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s) => (
            <ServiceCard key={s.id} s={s} headingLevel="h2" />
          ))}
        </ul>
      </section>
      <CtaBand site={site} />
    </>
  );
}
