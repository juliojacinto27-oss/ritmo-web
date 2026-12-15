"use client";
import { saveBanner, saveSettings } from "@/app/admin/actions";
import type { Field } from "./EntityManager";
import { SimpleForm } from "./SimpleForm";

const toLocalInput = (iso: unknown) => {
  if (!iso) return "";
  const d = new Date(String(iso));
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};

export function BannerForm({ initial }: { initial: Record<string, unknown> }) {
  const fields: Field[] = [
    { name: "is_active", label: "Mostrar el banner en la página", type: "checkbox", wide: true },
    { name: "eyebrow", label: "Etiqueta", type: "text", placeholder: "Convocatoria · Precio de lanzamiento" },
    { name: "cta_label", label: "Texto del botón", type: "text", placeholder: "Quiero participar" },
    { name: "message", label: "Mensaje", type: "textarea", placeholder: "Página web gratis para un negocio local…" },
    { name: "cta_url", label: "Enlace del botón (opcional)", type: "url", wide: true, help: "Si lo dejas vacío, el botón abre WhatsApp con el mensaje del banner." },
    { name: "starts_at", label: "Mostrar desde (opcional)", type: "date" },
    { name: "ends_at", label: "Ocultar después de (opcional)", type: "date" },
  ];
  return (
    <SimpleForm
      fields={fields}
      initial={{
        ...initial,
        starts_at: initial.starts_at ? toLocalInput(initial.starts_at).slice(0, 10) : "",
        ends_at: initial.ends_at ? toLocalInput(initial.ends_at).slice(0, 10) : "",
      }}
      action={(v) =>
        saveBanner({
          ...v,
          starts_at: v.starts_at ? `${v.starts_at}T00:00:00-06:00` : null,
          ends_at: v.ends_at ? `${v.ends_at}T23:59:59-06:00` : null,
        })
      }
      submitLabel="Guardar banner"
      successText="Banner guardado"
    />
  );
}

export function SettingsForm({ initial }: { initial: Record<string, unknown> }) {
  const fields: Field[] = [
    { name: "whatsapp", label: "Número de WhatsApp", type: "text", required: true, help: "52 + 10 dígitos, sin espacios. Ej.: 527531241652" },
    { name: "location", label: "Ubicación", type: "text", required: true },
    { name: "whatsapp_message", label: "Mensaje predeterminado de WhatsApp", type: "textarea" },
    { name: "facebook_url", label: "Facebook", type: "url", placeholder: "https://facebook.com/tu-pagina" },
    { name: "instagram_url", label: "Instagram", type: "url", placeholder: "https://instagram.com/tu-cuenta" },
    { name: "messenger_url", label: "Messenger", type: "url", placeholder: "https://m.me/tu-pagina" },
    { name: "tiktok_url", label: "TikTok", type: "url", placeholder: "https://tiktok.com/@tu-cuenta" },
    { name: "email", label: "Correo de contacto", type: "text" },
    { name: "legal_name", label: "Responsable (aviso de privacidad)", type: "text", help: "Tu nombre completo o razón social." },
    { name: "privacy_email", label: "Correo para datos personales", type: "text", help: "Para solicitudes ARCO." },
    { name: "ga4_id", label: "Google Analytics 4 (ID)", type: "text", placeholder: "G-XXXXXXXXXX" },
    { name: "meta_pixel_id", label: "Pixel de Meta (ID)", type: "text", placeholder: "Solo números" },
  ];
  return <SimpleForm fields={fields} initial={initial} action={saveSettings} successText="Ajustes guardados" />;
}
