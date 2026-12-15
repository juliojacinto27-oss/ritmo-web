import type { Package } from "./types";

const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export const formatPrice = (n: number | null | undefined) => (n == null ? "" : mxn.format(n));

/** ¿La promoción de un paquete está vigente en el momento `now`? */
export function promoActive(p: Package, now: number) {
  if (p.promo_price == null || p.regular_price == null || p.promo_price >= p.regular_price) return false;
  if (!p.promo_ends_at) return true;
  // Vigente hasta el final del día indicado (hora del centro de México, UTC-6).
  const end = new Date(`${p.promo_ends_at}T23:59:59-06:00`).getTime();
  return now <= end;
}

export function effectivePrice(p: Package, now: number) {
  return promoActive(p, now) ? p.promo_price : p.regular_price;
}

export function formatDateLong(iso: string) {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00-06:00` : iso);
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Mexico_City" });
}

export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
