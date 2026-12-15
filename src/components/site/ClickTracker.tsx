"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Mide los clics en cualquier elemento con data-track (p. ej. botones de WhatsApp). */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const { track: event, location, item } = el.dataset;
      if (event) track(event, { location, item, page: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
