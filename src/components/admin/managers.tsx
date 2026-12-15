"use client";
import { ICON_OPTIONS } from "@/components/site/Icon";
import { formatPrice } from "@/lib/format";
import { EntityManager, type Field, type Row } from "./EntityManager";
import { PortfolioImages, type ImgRow } from "./PortfolioImages";

const visible: Field = { name: "is_visible", label: "Visible en la página", type: "checkbox" };

/* ------------------------------ Paquetes ------------------------------ */
const packageFields: Field[] = [
  { name: "name", label: "Nombre", type: "text", required: true },
  { name: "kind", label: "Tipo", type: "select", options: [
      { value: "package", label: "Paquete (tarjeta de precio)" },
      { value: "maintenance", label: "Mantenimiento / mensualidad" },
    ] },
  { name: "tagline", label: "Frase corta", type: "text", wide: true, placeholder: "Para mostrar tus productos y recibir pedidos." },
  { name: "regular_price", label: "Precio regular", type: "money" },
  { name: "promo_price", label: "Precio de promoción (opcional)", type: "money", help: "Déjalo vacío si no hay promoción." },
  { name: "promo_ends_at", label: "La promoción termina el", type: "date", help: "Vacío = sin fecha de fin. Al pasar la fecha, se muestra el precio regular." },
  { name: "price_suffix", label: "Texto después del precio", type: "text", placeholder: "/mes" },
  { name: "features", label: "Lo que incluye", type: "lines", rows: 6 },
  { name: "delivery_time", label: "Tiempo de entrega", type: "text", placeholder: "10 días hábiles" },
  { name: "badge", label: "Etiqueta", type: "text", placeholder: "El más pedido" },
  { name: "is_featured", label: "Destacar este paquete", type: "checkbox", help: "fondo oscuro" },
  visible,
  { name: "slug", label: "Identificador (opcional)", type: "text", help: "Se llena solo si lo dejas vacío." },
];

export function PackagesManager({ rows }: { rows: Row[] }) {
  return (
    <EntityManager
      table="packages"
      rows={rows}
      fields={packageFields}
      addLabel="Agregar paquete"
      defaults={{ kind: "package", is_visible: true }}
      title={(r) => String(r.name)}
      subtitle={(r) => {
        const reg = r.regular_price != null ? formatPrice(Number(r.regular_price)) : "Sin precio";
        const promo = r.promo_price != null ? ` → ${formatPrice(Number(r.promo_price))}` : "";
        return `${reg}${promo}${r.price_suffix ? ` ${r.price_suffix}` : ""}`;
      }}
      badges={(r) => [r.kind === "maintenance" ? "Mensualidad" : "", r.is_featured ? String(r.badge || "Destacado") : ""].filter(Boolean)}
    />
  );
}

const addonFields: Field[] = [
  { name: "name", label: "Nombre", type: "text", required: true },
  { name: "price", label: "Precio (opcional)", type: "money" },
  { name: "description", label: "Descripción", type: "textarea" },
  { name: "price_note", label: "Nota de precio", type: "text", placeholder: "Cotízalo · /año · desde" },
  visible,
];

export function AddonsManager({ rows }: { rows: Row[] }) {
  return (
    <EntityManager
      table="addons"
      rows={rows}
      fields={addonFields}
      addLabel="Agregar servicio adicional"
      defaults={{ is_visible: true }}
      title={(r) => String(r.name)}
      subtitle={(r) => (r.price != null ? formatPrice(Number(r.price)) : String(r.price_note ?? ""))}
    />
  );
}

/* ------------------------------ Servicios ------------------------------ */
const serviceFields: Field[] = [
  { name: "name", label: "Nombre", type: "text", required: true },
  { name: "price_from", label: "Precio “desde” (opcional)", type: "money" },
  { name: "icon", label: "Ícono", type: "icon" },
  { name: "short_description", label: "Descripción corta", type: "text", wide: true },
  { name: "solves", label: "Qué resuelve", type: "textarea" },
  { name: "ideal_for", label: "Ideal para", type: "textarea", rows: 2 },
  { name: "description", label: "Descripción completa (página del servicio)", type: "textarea", rows: 5 },
  { name: "seo_title", label: "Título para Google", type: "text", help: "Menos de 60 caracteres." },
  { name: "seo_description", label: "Descripción para Google", type: "text", help: "140 a 160 caracteres." },
  { name: "slug", label: "Dirección de la página", type: "text", help: "ej. menu-digital-qr → /servicios/menu-digital-qr" },
  visible,
];

export function ServicesManager({ rows }: { rows: Row[] }) {
  return (
    <EntityManager
      table="services"
      rows={rows}
      fields={serviceFields}
      iconChoices={ICON_OPTIONS}
      addLabel="Agregar servicio"
      defaults={{ icon: "web", is_visible: true }}
      title={(r) => String(r.name)}
      subtitle={(r) => `/servicios/${r.slug}`}
      badges={(r) => (r.price_from != null ? [`Desde ${formatPrice(Number(r.price_from))}`] : [])}
    />
  );
}

/* ------------------------------ Portafolio ------------------------------ */
export function PortfolioManager({
  rows,
  services,
  testimonials,
  images,
}: {
  rows: Row[];
  services: { id: string; name: string }[];
  testimonials: { id: string; author_name: string; business_name: string | null }[];
  images: ImgRow[];
}) {
  const fields: Field[] = [
    { name: "title", label: "Nombre del negocio", type: "text", required: true },
    { name: "industry", label: "Giro", type: "text", placeholder: "Cafetería" },
    { name: "city", label: "Ciudad", type: "text", placeholder: "Lázaro Cárdenas" },
    {
      name: "service_id",
      label: "Servicio contratado",
      type: "select",
      options: [{ value: "", label: "— Ninguno —" }, ...services.map((s) => ({ value: s.id, label: s.name }))],
    },
    { name: "client_url", label: "Enlace a la página del cliente", type: "url", placeholder: "https://" },
    {
      name: "testimonial_id",
      label: "Testimonio asociado",
      type: "select",
      options: [
        { value: "", label: "— Ninguno —" },
        ...testimonials.map((t) => ({ value: t.id, label: `${t.author_name}${t.business_name ? ` · ${t.business_name}` : ""}` })),
      ],
    },
    { name: "summary", label: "Resumen (se ve en la tarjeta)", type: "textarea", rows: 2 },
    { name: "challenge", label: "El reto", type: "textarea" },
    { name: "solution", label: "Lo que hicimos", type: "textarea" },
    {
      name: "mockup",
      label: "Vista de ejemplo (si no hay imágenes)",
      type: "select",
      options: [
        { value: "", label: "Ninguna" },
        { value: "cafe", label: "Cafetería / restaurante" },
        { value: "boutique", label: "Tienda / boutique" },
        { value: "barber", label: "Barbería / estética" },
        { value: "pro", label: "Servicios profesionales" },
      ],
    },
    { name: "slug", label: "Dirección de la página", type: "text", help: "Se llena sola si la dejas vacía." },
    { name: "is_featured", label: "Destacado en la página principal", type: "checkbox" },
    { name: "is_example", label: "Es un ejemplo (no es cliente real)", type: "checkbox", help: "muestra la etiqueta “Ejemplo”" },
    visible,
  ];
  return (
    <EntityManager
      table="portfolio_items"
      rows={rows}
      fields={fields}
      addLabel="Agregar caso"
      defaults={{ is_visible: true, is_featured: true }}
      title={(r) => String(r.title)}
      subtitle={(r) => [r.industry, r.city].filter(Boolean).join(" · ")}
      badges={(r) => [r.is_featured ? "Destacado" : "", r.is_example ? "Ejemplo" : ""].filter(Boolean)}
      extra={(r) => <PortfolioImages itemId={r.id} title={String(r.title)} images={images.filter((i) => i.item_id === r.id)} />}
      emptyText="Aún no hay casos. Agrega el primero."
    />
  );
}

/* ------------------------------ Testimonios ------------------------------ */
const testimonialFields: Field[] = [
  { name: "author_name", label: "Nombre", type: "text", required: true },
  { name: "business_name", label: "Negocio", type: "text" },
  { name: "quote", label: "Testimonio", type: "textarea", rows: 4, required: true, help: "Escríbelo tal como lo dijo tu cliente." },
  { name: "photo_path", label: "Foto (opcional)", type: "image", folder: "testimonios" },
  visible,
];

export function TestimonialsManager({ rows }: { rows: Row[] }) {
  return (
    <EntityManager
      table="testimonials"
      rows={rows}
      fields={testimonialFields}
      addLabel="Agregar testimonio"
      defaults={{ is_visible: true }}
      title={(r) => String(r.author_name)}
      subtitle={(r) => String(r.business_name ?? "")}
      emptyText="No hay testimonios. La sección no aparece en la página hasta que agregues uno real."
    />
  );
}

/* ------------------------------ Preguntas frecuentes ------------------------------ */
const faqFields: Field[] = [
  { name: "question", label: "Pregunta", type: "text", required: true, wide: true },
  { name: "answer", label: "Respuesta", type: "textarea", rows: 4, required: true },
  visible,
];

export function FaqsManager({ rows }: { rows: Row[] }) {
  return (
    <EntityManager
      table="faqs"
      rows={rows}
      fields={faqFields}
      addLabel="Agregar pregunta"
      defaults={{ is_visible: true }}
      title={(r) => String(r.question)}
    />
  );
}
