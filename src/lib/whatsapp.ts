import type { Settings } from "./types";

export const DEFAULT_WA = "527531241652";

export function waLink(number: string | null | undefined, text?: string) {
  const digits = (number || DEFAULT_WA).replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const generalMessage = (s: Settings) =>
  s.whatsapp_message || "Hola, Ritmo Web. Me interesa una página para mi negocio. ¿Me dan información?";

export const packageMessage = (name: string, price?: string) =>
  `Hola, Ritmo Web. Quiero el paquete ${name}${price ? ` (${price})` : ""}. ¿Me dan más información?`;

export const serviceMessage = (name: string) =>
  `Hola, Ritmo Web. Me interesa el servicio de ${name}. ¿Me dan información?`;

/** Convierte un teléfono mexicano capturado por el usuario en formato para wa.me */
export function normalizeMxPhone(raw: string | null | undefined) {
  if (!raw) return null;
  let d = raw.replace(/\D/g, "");
  if (d.length === 10) d = `52${d}`;
  if (d.length === 13 && d.startsWith("521")) d = `52${d.slice(3)}`;
  return d.length >= 11 && d.length <= 13 ? d : null;
}
