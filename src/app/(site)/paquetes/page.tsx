import type { Metadata } from "next";
import { getSite } from "@/lib/data";
import { faqSchema, offerCatalog } from "@/lib/schema";
import { SITE_URL } from "@/lib/env";
import { Faq } from "@/components/sections/Faq";
import { Packages } from "@/components/sections/Packages";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";

export const metadata: Metadata = {
  title: "Paquetes y precios de páginas web",
  description:
    "Precios claros para tu página web, catálogo digital o tienda en línea: paquetes Arranque, Vitrina y Negocio Pro, mantenimiento mensual y servicios adicionales.",
  alternates: { canonical: "/paquetes" },
};

export default async function PaquetesPage() {
  const site = await getSite();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#negocio`,
          name: "Ritmo Web",
          url: SITE_URL,
          hasOfferCatalog: offerCatalog(site),
        }}
      />
      {site.faqs.length > 0 && <JsonLd data={faqSchema(site)} />}
      <PromoBanner site={site} />
      <Packages site={site} headingAs="h1" />
      <Faq site={site} />
      <CtaBand site={site} />
    </>
  );
}
