import type { SectionContent } from "./types";

/**
 * Describe los textos editables de cada sección. El panel genera los
 * formularios a partir de esta lista, y el sitio usa `DEFAULT_CONTENT`
 * cuando un campo está vacío.
 */
export type FieldDef =
  | { name: string; label: string; type: "text" | "textarea"; help?: string }
  | {
      name: string;
      label: string;
      type: "list";
      help?: string;
      itemLabel: string;
      itemFields: { name: string; label: string; type: "text" | "textarea" }[];
    };

export type SectionDef = { key: string; label: string; description: string; fields: FieldDef[] };

const heading = (eyebrow = true): FieldDef[] => [
  ...(eyebrow ? [{ name: "eyebrow", label: "Etiqueta pequeña", type: "text" } as FieldDef] : []),
  { name: "title", label: "Título", type: "text" },
  { name: "subtitle", label: "Subtítulo", type: "textarea" },
];

export const CONTENT_SCHEMA: SectionDef[] = [
  {
    key: "hero",
    label: "Inicio (portada)",
    description: "Lo primero que ve la gente al entrar.",
    fields: [
      ...heading(),
      { name: "cta_primary", label: "Botón principal (abre WhatsApp)", type: "text" },
      { name: "cta_secondary", label: "Botón secundario", type: "text" },
      {
        name: "highlights",
        label: "Puntos de confianza",
        type: "list",
        itemLabel: "Punto",
        itemFields: [{ name: "text", label: "Texto", type: "text" }],
      },
    ],
  },
  {
    key: "problems",
    label: "Problemas que resolvemos",
    description: "Tarjetas con dolores comunes y su solución.",
    fields: [
      ...heading(),
      {
        name: "items",
        label: "Tarjetas",
        type: "list",
        itemLabel: "Tarjeta",
        itemFields: [
          { name: "problem", label: "Pregunta / problema", type: "text" },
          { name: "solution", label: "Solución", type: "textarea" },
        ],
      },
    ],
  },
  { key: "services", label: "Servicios", description: "Encabezado de la sección de servicios.", fields: heading() },
  { key: "examples", label: "Ejemplos por giro", description: "Encabezado de las pestañas de ejemplos.", fields: heading() },
  {
    key: "packages",
    label: "Paquetes",
    description: "Encabezado y notas de la sección de precios.",
    fields: [
      ...heading(),
      { name: "note", label: "Nota bajo los paquetes", type: "textarea" },
      { name: "addons_title", label: "Título de servicios adicionales", type: "text" },
    ],
  },
  { key: "quote", label: "Cotizador", description: "Encabezado del cotizador rápido.", fields: heading() },
  {
    key: "process",
    label: "Cómo trabajamos",
    description: "Los pasos del proceso (se dibujan como barras que suben).",
    fields: [
      ...heading(),
      {
        name: "steps",
        label: "Pasos",
        type: "list",
        itemLabel: "Paso",
        itemFields: [
          { name: "title", label: "Título", type: "text" },
          { name: "text", label: "Descripción", type: "textarea" },
        ],
      },
    ],
  },
  { key: "portfolio", label: "Portafolio", description: "Encabezado de la sección de casos.", fields: heading() },
  { key: "testimonials", label: "Testimonios", description: "Encabezado de testimonios.", fields: heading() },
  { key: "faq", label: "Preguntas frecuentes", description: "Encabezado. Las preguntas se editan abajo.", fields: heading() },
  {
    key: "contact",
    label: "Contacto",
    description: "Encabezado y horario de atención.",
    fields: [...heading(), { name: "hours", label: "Horario de atención", type: "text" }],
  },
  {
    key: "footer",
    label: "Pie de página",
    description: "Texto breve junto al logo.",
    fields: [{ name: "about", label: "Texto", type: "textarea" }],
  },
  {
    key: "seo",
    label: "Google y redes (SEO)",
    description: "Cómo aparece la página principal en Google y al compartirla.",
    fields: [
      { name: "home_title", label: "Título para Google", type: "text", help: "Ideal: menos de 60 caracteres." },
      { name: "home_description", label: "Descripción para Google", type: "textarea", help: "Ideal: 140 a 160 caracteres." },
    ],
  },
];

export const DEFAULT_CONTENT: Record<string, SectionContent> = {
  hero: {
    eyebrow: "Estudio digital · Lázaro Cárdenas, Mich.",
    title: "Ponle ritmo a tu negocio.",
    subtitle: "Tu negocio en internet, listo para mostrar tus productos y recibir pedidos por WhatsApp.",
    cta_primary: "Cotiza por mensaje",
    cta_secondary: "Ver ejemplos",
    highlights: [
      { text: "Listo desde 5 días hábiles" },
      { text: "Se ve perfecto en celular" },
      { text: "Sin tecnicismos: tú solo mandas fotos y precios" },
    ],
  },
  problems: {
    eyebrow: "Lo que te frena",
    title: "¿Te suena familiar?",
    subtitle: "Son los problemas que más escuchamos de negocios como el tuyo. Todos tienen solución.",
    items: [
      {
        problem: "¿Te preguntan los precios uno por uno?",
        solution: "Un catálogo o menú en línea con precios y fotos. Mandas un enlace y listo: menos mensajes repetidos.",
      },
      {
        problem: "¿Pierdes clientes por no contestar a tiempo?",
        solution: "Tus clientes ven todo lo que ofreces a cualquier hora y te escriben con el pedido ya armado.",
      },
      {
        problem: "¿Tus productos solo se ven en Facebook?",
        solution: "Una página propia, ordenada y fácil de compartir, que no depende del algoritmo de una red social.",
      },
      {
        problem: "¿No apareces cuando te buscan en Google?",
        solution: "Página preparada para buscadores y alta en Google Maps para que te encuentren cerca de ti.",
      },
    ],
  },
  services: {
    eyebrow: "Servicios",
    title: "Todo lo que tu negocio necesita en internet",
    subtitle: "Elige una solución o combínalas. Te recomendamos lo que de verdad te sirve, sin venderte de más.",
  },
  examples: {
    eyebrow: "Ejemplos por giro",
    title: "Así se vería tu negocio",
    subtitle: "Diseños pensados para cada tipo de negocio. Toca una pestaña para ver el ejemplo.",
  },
  packages: {
    eyebrow: "Paquetes",
    title: "Precios claros, sin sorpresas",
    subtitle: "Elige el paquete que va con tu negocio. Si no sabes cuál, escríbenos y te orientamos.",
    note: "Precios en pesos mexicanos. Los tiempos de entrega cuentan a partir de que recibimos tus fotos, precios y textos.",
    addons_title: "Servicios adicionales",
  },
  quote: {
    eyebrow: "Cotizador rápido",
    title: "Cotiza en menos de un minuto",
    subtitle: "Responde 4 preguntas y te mandamos tu cotización por WhatsApp.",
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Cuatro pasos y tu negocio ya suena en internet",
    subtitle: "Un proceso sencillo. Tú te enfocas en tu negocio; nosotros en la parte técnica.",
    steps: [
      { title: "Nos escribes", text: "Platícanos de tu negocio por WhatsApp y te recomendamos el paquete ideal." },
      { title: "Nos mandas fotos y precios", text: "Fotos de tus productos, lista de precios, horarios y ubicación. Te decimos exactamente qué necesitamos." },
      { title: "Revisamos el boceto contigo", text: "Te mostramos cómo va quedando y hacemos los ajustes incluidos en tu paquete." },
      { title: "Recibes tu enlace listo", text: "Tu página publicada, con su enlace para compartir en WhatsApp, Facebook e Instagram." },
    ],
  },
  portfolio: {
    eyebrow: "Portafolio",
    title: "Trabajos que hablan por nosotros",
    subtitle: "Casos de negocios locales: qué necesitaban y qué les entregamos.",
  },
  testimonials: {
    eyebrow: "Testimonios",
    title: "Lo que dicen nuestros clientes",
    subtitle: "",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Resolvemos tus dudas",
    subtitle: "¿Tienes otra pregunta? Escríbenos por WhatsApp, te contestamos con gusto.",
  },
  contact: {
    eyebrow: "Contacto",
    title: "Platiquemos de tu negocio",
    subtitle: "Escríbenos por el medio que prefieras. Atendemos en Lázaro Cárdenas y en línea para todo México.",
    hours: "Lunes a sábado, 9:00 a 19:00 h",
  },
  footer: {
    about: "Páginas web, catálogos digitales, menús con QR y tiendas en línea para emprendedores y pequeños negocios.",
  },
  seo: {
    home_title: "Páginas web para negocios en Lázaro Cárdenas | Ritmo Web",
    home_description:
      "Páginas web, catálogos digitales para WhatsApp, menús digitales QR y tiendas en línea para negocios en Lázaro Cárdenas, Michoacán y todo México. Cotiza por mensaje.",
  },
};

/** Une el contenido guardado con los textos por defecto (campo por campo). */
export function mergeContent(saved: Record<string, SectionContent> | null | undefined) {
  const out: Record<string, SectionContent> = {};
  for (const key of new Set([...Object.keys(DEFAULT_CONTENT), ...Object.keys(saved ?? {})])) {
    const base = DEFAULT_CONTENT[key] ?? {};
    const over = saved?.[key] ?? {};
    const merged: SectionContent = { ...base };
    for (const [k, v] of Object.entries(over)) {
      const empty = v == null || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0);
      // Los subtítulos y textos opcionales pueden quedar vacíos a propósito.
      if (!empty || k === "subtitle" || k === "eyebrow") merged[k] = v as SectionContent[string];
    }
    out[key] = merged;
  }
  return out;
}
