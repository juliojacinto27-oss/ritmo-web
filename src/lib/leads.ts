// Constantes compartidas (navegador y servidor). El esquema de validación
// vive en lead-schema.ts para no cargar zod en el navegador.

export const INDUSTRIES = [
  "Restaurante o cafetería",
  "Tienda o boutique",
  "Barbería o estética",
  "Servicios profesionales",
  "Salud o bienestar",
  "Otro",
] as const;

export const READINESS = ["Sí", "Algunos", "Todavía no"] as const;

export const NOT_SURE = "Aún no sé, quiero que me orienten";

export const LEAD_STATUSES = [
  { value: "nuevo", label: "Nuevo" },
  { value: "contactado", label: "Contactado" },
  { value: "cotizado", label: "Cotizado" },
  { value: "cliente", label: "Cliente" },
  { value: "descartado", label: "Descartado" },
] as const;

export function quoteSummary(l: {
  name: string;
  business_name?: string;
  industry?: string;
  city?: string;
  needs?: string[];
  has_photos?: string;
  has_prices?: string;
}) {
  const lines = [
    "Hola, Ritmo Web 👋 Acabo de llenar el cotizador:",
    `• Nombre: ${l.name}`,
    l.business_name ? `• Negocio: ${l.business_name}` : null,
    l.industry ? `• Giro: ${l.industry}` : null,
    l.city ? `• Ciudad: ${l.city}` : null,
    l.needs?.length ? `• Necesito: ${l.needs.join(", ")}` : null,
    l.has_photos ? `• ¿Tengo fotos?: ${l.has_photos}` : null,
    l.has_prices ? `• ¿Tengo precios?: ${l.has_prices}` : null,
    "¿Me pueden cotizar?",
  ];
  return lines.filter(Boolean).join("\n");
}
