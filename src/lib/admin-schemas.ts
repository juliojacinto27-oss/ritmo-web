import { z } from "zod";
import { ICON_OPTIONS } from "@/components/site/Icon";

/* Utilidades: los formularios mandan texto; aquí se limpia y convierte. */
const str = (max = 500) =>
  z.preprocess((v) => (v == null ? "" : String(v).trim()), z.string().max(max, `Máximo ${max} caracteres`));
const req = (label: string, max = 200) =>
  z.preprocess((v) => (v == null ? "" : String(v).trim()), z.string().min(1, `${label} es obligatorio`).max(max));
const nullableStr = (max = 500) =>
  z.preprocess((v) => {
    const s = v == null ? "" : String(v).trim();
    return s === "" ? null : s;
  }, z.string().max(max, `Máximo ${max} caracteres`).nullable());
const money = z.preprocess((v) => {
  if (v === "" || v == null) return null;
  const n = Number(String(v).replace(/[$,\s]/g, ""));
  return Number.isFinite(n) ? n : NaN;
}, z.number({ message: "Escribe un número" }).min(0, "No puede ser negativo").max(10_000_000).nullable());
const bool = z.preprocess((v) => v === true || v === "true" || v === "on", z.boolean());
const date = z.preprocess(
  (v) => (v == null || v === "" ? null : String(v)),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida").nullable(),
);
const datetime = z.preprocess(
  (v) => (v == null || v === "" ? null : new Date(String(v)).toISOString()),
  z.string().nullable(),
);
const url = z.preprocess(
  (v) => {
    const s = v == null ? "" : String(v).trim();
    if (!s) return null;
    return /^https?:\/\//i.test(s) ? s : `https://${s}`;
  },
  z.url({ message: "Enlace inválido" }).max(500).nullable(),
);
const uuid = z.preprocess((v) => (v ? String(v) : null), z.uuid().nullable());
const lines = z.preprocess(
  (v) =>
    Array.isArray(v)
      ? v
      : String(v ?? "")
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
  z.array(z.string().max(200)).max(30),
);
const slug = z.preprocess(
  (v) => (v == null ? "" : String(v).trim().toLowerCase()),
  z.string().regex(/^[a-z0-9-]*$/, "Solo minúsculas, números y guiones").max(80),
);

export const TABLES = {
  services: {
    role: "admin",
    schema: z.object({
      name: req("El nombre"),
      slug,
      icon: z.enum(ICON_OPTIONS),
      short_description: str(200),
      solves: str(400),
      ideal_for: str(300),
      description: str(3000),
      price_from: money,
      seo_title: str(70),
      seo_description: str(200),
      is_visible: bool,
    }),
  },
  packages: {
    role: "admin",
    schema: z.object({
      name: req("El nombre"),
      slug,
      tagline: str(200),
      kind: z.enum(["package", "maintenance"]),
      regular_price: money,
      promo_price: money,
      promo_ends_at: date,
      price_suffix: str(20),
      features: lines,
      delivery_time: str(80),
      is_featured: bool,
      badge: str(40),
      is_visible: bool,
    }),
  },
  addons: {
    role: "admin",
    schema: z.object({
      name: req("El nombre"),
      description: str(400),
      price: money,
      price_note: str(80),
      is_visible: bool,
    }),
  },
  faqs: {
    role: "staff",
    schema: z.object({ question: req("La pregunta", 300), answer: req("La respuesta", 3000), is_visible: bool }),
  },
  testimonials: {
    role: "staff",
    schema: z.object({
      author_name: req("El nombre", 100),
      business_name: str(120),
      photo_path: nullableStr(300),
      quote: req("El testimonio", 1200),
      is_visible: bool,
    }),
  },
  portfolio_items: {
    role: "staff",
    schema: z.object({
      title: req("El nombre del negocio", 120),
      slug,
      industry: str(80),
      city: str(80),
      service_id: uuid,
      client_url: url,
      summary: str(400),
      challenge: str(2000),
      solution: str(2000),
      testimonial_id: uuid,
      mockup: z.preprocess((v) => (v ? v : null), z.enum(["cafe", "boutique", "barber", "pro"]).nullable()),
      is_example: bool,
      is_featured: bool,
      is_visible: bool,
    }),
  },
  portfolio_images: {
    role: "staff",
    schema: z.object({
      kind: z.enum(["antes", "despues", "movil", "escritorio", "otra"]),
      alt: str(200),
    }),
  },
} as const;

export type TableName = keyof typeof TABLES;
export const SLUG_TABLES: Partial<Record<TableName, string>> = {
  services: "name",
  packages: "name",
  portfolio_items: "title",
};

export const settingsSchema = z.object({
  whatsapp: z.preprocess(
    (v) => String(v ?? "").replace(/\D/g, ""),
    z.string().regex(/^52\d{10}$/, "Usa 52 + 10 dígitos, por ejemplo 527531241652"),
  ),
  whatsapp_message: str(300),
  facebook_url: url,
  instagram_url: url,
  messenger_url: url,
  tiktok_url: url,
  email: z.preprocess((v) => (v ? String(v).trim() : null), z.email({ message: "Correo inválido" }).nullable()),
  location: req("La ubicación", 120),
  legal_name: nullableStr(160),
  privacy_email: z.preprocess((v) => (v ? String(v).trim() : null), z.email({ message: "Correo inválido" }).nullable()),
  ga4_id: z.preprocess((v) => (v ? String(v).trim().toUpperCase() : null), z.string().regex(/^G-[A-Z0-9]{4,20}$/, "Debe verse como G-XXXXXXX").nullable()),
  meta_pixel_id: z.preprocess((v) => (v ? String(v).trim() : null), z.string().regex(/^\d{6,20}$/, "Solo números").nullable()),
});

export const bannerSchema = z.object({
  is_active: bool,
  eyebrow: nullableStr(60),
  message: str(240),
  cta_label: nullableStr(40),
  cta_url: url,
  starts_at: datetime,
  ends_at: datetime,
});
