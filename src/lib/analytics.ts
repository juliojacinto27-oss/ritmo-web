"use client";
import { track as vercelTrack } from "@vercel/analytics";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Envía un evento a Google Analytics 4, Meta Pixel y Vercel Analytics
 * (cada uno solo si está configurado).
 *  - whatsapp_click → GA4 "whatsapp_click" + Pixel "Contact"
 *  - generate_lead  → GA4 "generate_lead"  + Pixel "Lead"
 */
export function track(event: string, params: Params = {}) {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ""));
  try {
    window.gtag?.("event", event, clean);
    if (window.fbq) {
      if (event === "whatsapp_click") window.fbq("track", "Contact", clean);
      else if (event === "generate_lead") window.fbq("track", "Lead", clean);
      else window.fbq("trackCustom", event, clean);
    }
    vercelTrack(event, clean as Record<string, string | number>);
  } catch {
    /* la analítica nunca debe romper la página */
  }
}
