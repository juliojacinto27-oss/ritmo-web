import type { Site } from "@/lib/types";
import { text } from "@/lib/data";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { ContactForm } from "@/components/site/ContactForm";
import { Icon, type AnyIcon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Contact({ site }: { site: Site }) {
  const s = site.settings;
  const phone = s.whatsapp.replace(/^52/, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
  const channels: { icon: AnyIcon; label: string; value: string; href?: string; track?: string }[] = [
    { icon: "whatsapp", label: "WhatsApp", value: phone, href: waLink(s.whatsapp, generalMessage(s)), track: "whatsapp_click" },
    ...(s.messenger_url ? [{ icon: "messenger" as AnyIcon, label: "Messenger", value: "Escríbenos en Facebook", href: s.messenger_url, track: "messenger_click" }] : []),
    ...(s.facebook_url ? [{ icon: "facebook" as AnyIcon, label: "Facebook", value: "Ritmo Web", href: s.facebook_url, track: "social_click" }] : []),
    ...(s.instagram_url ? [{ icon: "instagram" as AnyIcon, label: "Instagram", value: "Ritmo Web", href: s.instagram_url, track: "social_click" }] : []),
    ...(s.email ? [{ icon: "mail" as AnyIcon, label: "Correo", value: s.email, href: `mailto:${s.email}` }] : []),
    { icon: "pin", label: "Ubicación", value: `${s.location} · En línea para todo México` },
    { icon: "clock", label: "Horario", value: text(site, "contact", "hours") },
  ];
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="on-dark border-b border-white/10 bg-tinta py-20 sm:py-24">
      <div className="container-rw grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="contacto-title"
            tone="dark"
            eyebrow={text(site, "contact", "eyebrow")}
            title={text(site, "contact", "title")}
            subtitle={text(site, "contact", "subtitle")}
          />
          <ul className="mt-10 space-y-3">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full ${c.icon === "whatsapp" ? "bg-wa text-tinta" : "bg-white/[0.07] text-cian"}`}>
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wider text-niebla uppercase">{c.label}</span>
                    <span className="block font-medium text-white">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      data-track={c.track}
                      data-location="contacto"
                      data-item={c.label}
                      className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-white/[0.04]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-2">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="card-dark relative p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-white">¿Prefieres que te contactemos?</h3>
          <p className="mt-1 mb-6 text-niebla">Déjanos tus datos y te escribimos.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
