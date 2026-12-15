import type { ReactNode } from "react";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

/** Enlace a WhatsApp con medición de clic. */
export function WaButton({
  number,
  message,
  location,
  item,
  children,
  className = "btn-wa",
  icon = true,
}: {
  number: string;
  message?: string;
  location: string;
  item?: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}) {
  return (
    <a
      href={waLink(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-location={location}
      data-item={item}
      className={className}
    >
      {icon && <Icon name="whatsapp" className="size-5 shrink-0" />}
      {children}
      <span className="sr-only"> (abre WhatsApp)</span>
    </a>
  );
}
