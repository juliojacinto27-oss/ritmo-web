import type { Site } from "@/lib/types";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

export function WhatsAppFloat({ site }: { site: Site }) {
  return (
    <a
      href={waLink(site.settings.whatsapp, generalMessage(site.settings))}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-location="flotante"
      className="group fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-wa p-3.5 text-tinta shadow-[0_12px_30px_-8px_rgba(10,19,48,0.55)] transition hover:bg-wa-dark sm:right-6 sm:bottom-6"
    >
      <Icon name="whatsapp" className="size-7" />
      <span className="sr-only sm:not-sr-only sm:pr-1 sm:text-sm sm:font-semibold">Escríbenos</span>
      <span className="sr-only"> por WhatsApp</span>
    </a>
  );
}
