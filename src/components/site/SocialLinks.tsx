import type { Settings } from "@/lib/types";
import { Icon, type AnyIcon } from "./Icon";

export function socialList(s: Settings) {
  return (
    [
      { url: s.facebook_url, label: "Facebook", icon: "facebook" },
      { url: s.instagram_url, label: "Instagram", icon: "instagram" },
      { url: s.messenger_url, label: "Messenger", icon: "messenger" },
      { url: s.tiktok_url, label: "TikTok", icon: "chat" },
    ] as { url: string | null; label: string; icon: AnyIcon }[]
  ).filter((x): x is { url: string; label: string; icon: AnyIcon } => Boolean(x.url));
}

export function SocialLinks({ settings, className = "" }: { settings: Settings; className?: string }) {
  const items = socialList(settings);
  if (!items.length) return <p className={`text-sm ${className}`}>Muy pronto en redes sociales.</p>;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((s) => (
        <li key={s.label}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-cian hover:text-cian"
            data-track={s.label === "Messenger" ? "messenger_click" : "social_click"}
            data-location="footer"
            data-item={s.label}
          >
            <Icon name={s.icon} className="size-5" />
            <span className="sr-only">{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
