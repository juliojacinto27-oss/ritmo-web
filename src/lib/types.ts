export type IconName =
  | "web"
  | "catalog"
  | "store"
  | "qr"
  | "calendar"
  | "landing"
  | "whatsapp"
  | "portfolio"
  | "nfc"
  | "map"
  | "mail"
  | "camera"
  | "globe"
  | "star"
  | "chat";

export type MockupKind = "cafe" | "boutique" | "barber" | "pro";

export type Settings = {
  whatsapp: string;
  whatsapp_message: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  messenger_url: string | null;
  tiktok_url: string | null;
  email: string | null;
  location: string;
  legal_name: string | null;
  privacy_email: string | null;
  ga4_id: string | null;
  meta_pixel_id: string | null;
};

export type Service = {
  id: string;
  slug: string;
  name: string;
  icon: IconName;
  short_description: string | null;
  solves: string | null;
  ideal_for: string | null;
  description: string | null;
  price_from: number | null;
  seo_title: string | null;
  seo_description: string | null;
  sort_order: number;
};

export type Package = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  kind: "package" | "maintenance";
  regular_price: number | null;
  promo_price: number | null;
  promo_ends_at: string | null;
  price_suffix: string | null;
  features: string[];
  delivery_time: string | null;
  is_featured: boolean;
  badge: string | null;
  sort_order: number;
};

export type Addon = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  price_note: string | null;
  sort_order: number;
};

export type Testimonial = {
  id: string;
  author_name: string;
  business_name: string | null;
  photo_path: string | null;
  quote: string;
  sort_order: number;
};

export type PortfolioImage = {
  path: string;
  kind: "antes" | "despues" | "movil" | "escritorio" | "otra";
  alt: string;
};

export type PortfolioItem = {
  id: string;
  slug: string;
  title: string;
  industry: string | null;
  city: string | null;
  service_id: string | null;
  service_name: string | null;
  service_slug: string | null;
  client_url: string | null;
  summary: string | null;
  challenge: string | null;
  solution: string | null;
  is_example: boolean;
  is_featured: boolean;
  mockup: MockupKind | null;
  testimonial_id: string | null;
  testimonial: Testimonial | null;
  images: PortfolioImage[];
  sort_order: number;
};

export type Faq = { id: string; question: string; answer: string };

export type Banner = {
  is_active: boolean;
  eyebrow: string | null;
  message: string;
  cta_label: string | null;
  cta_url: string | null;
  starts_at: string | null;
  ends_at: string | null;
};

export type ContentValue = string | Array<Record<string, string>>;
export type SectionContent = Record<string, ContentValue>;

export type SiteData = {
  settings: Settings;
  content: Record<string, SectionContent>;
  faqs: Faq[];
  banner: Banner | null;
  services: Service[];
  packages: Package[];
  addons: Addon[];
  testimonials: Testimonial[];
  portfolio: PortfolioItem[];
  published_at: string | null;
};

/** Datos del sitio + momento en que se generaron (para promociones con fecha). */
export type Site = SiteData & { now: number; isPreview: boolean };
