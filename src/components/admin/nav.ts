import type { AnyIcon } from "@/components/site/Icon";

export const ADMIN_NAV: { href: string; label: string; icon: AnyIcon; adminOnly?: boolean }[] = [
  { href: "/admin", label: "Inicio", icon: "spark" },
  { href: "/admin/prospectos", label: "Prospectos", icon: "chat", adminOnly: true },
  { href: "/admin/paquetes", label: "Paquetes", icon: "star", adminOnly: true },
  { href: "/admin/servicios", label: "Servicios", icon: "catalog", adminOnly: true },
  { href: "/admin/portafolio", label: "Portafolio", icon: "portfolio" },
  { href: "/admin/testimonios", label: "Testimonios", icon: "messenger" },
  { href: "/admin/textos", label: "Textos del sitio", icon: "landing" },
  { href: "/admin/ajustes", label: "WhatsApp y redes", icon: "whatsapp", adminOnly: true },
  { href: "/admin/usuarios", label: "Usuarios", icon: "globe", adminOnly: true },
];
