import type { Site } from "./types";
import { SITE_URL } from "./env";
import { effectivePrice, promoActive } from "./format";
import { socialList } from "@/components/site/SocialLinks";

export function businessSchema(site: Site) {
  const s = site.settings;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#negocio`,
    name: "Ritmo Web",
    slogan: "Ponle ritmo a tu negocio.",
    description:
      "Estudio de soluciones digitales: páginas web, catálogos digitales, menús con QR, tiendas en línea, agendas de citas, landing pages y etiquetas NFC para reseñas en Google.",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    telephone: `+${s.whatsapp.replace(/\D/g, "")}`,
    ...(s.email ? { email: s.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lázaro Cárdenas",
      addressRegion: "Michoacán",
      addressCountry: "MX",
    },
    areaServed: [
      { "@type": "City", name: "Lázaro Cárdenas" },
      { "@type": "Country", name: "México" },
    ],
    priceRange: "$$",
    sameAs: socialList(s).map((x) => x.url),
    hasOfferCatalog: offerCatalog(site),
  };
}

export function offerCatalog(site: Site) {
  return {
    "@type": "OfferCatalog",
    name: "Paquetes de Ritmo Web",
    itemListElement: site.packages
      .filter((p) => effectivePrice(p, site.now) != null)
      .map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: [p.tagline, ...p.features].filter(Boolean).join(". "),
        price: effectivePrice(p, site.now),
        priceCurrency: "MXN",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/paquetes`,
        ...(promoActive(p, site.now) && p.promo_ends_at ? { priceValidUntil: p.promo_ends_at } : {}),
        itemOffered: { "@type": "Service", name: `Paquete ${p.name}` },
      })),
  };
}

export function faqSchema(site: Site) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
