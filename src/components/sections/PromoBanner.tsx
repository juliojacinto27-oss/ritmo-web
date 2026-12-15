import type { Site } from "@/lib/types";
import { EqBars } from "@/components/site/EqBars";
import { Icon } from "@/components/site/Icon";
import { WaButton } from "@/components/site/WaButton";

export function bannerVisible(site: Site) {
  const b = site.banner;
  if (!b || !b.is_active || !b.message.trim()) return false;
  if (b.starts_at && new Date(b.starts_at).getTime() > site.now) return false;
  if (b.ends_at && new Date(b.ends_at).getTime() < site.now) return false;
  return true;
}

export function PromoBanner({ site }: { site: Site }) {
  if (!bannerVisible(site)) return null;
  const b = site.banner!;
  const label = b.cta_label || "Quiero participar";
  return (
    <section aria-label={b.eyebrow || "Promoción"} className="bg-white py-10">
      <div className="container-rw">
        <div className="relative overflow-hidden rounded-3xl bg-pulso-dark px-7 py-8 text-white sm:px-10">
          <EqBars className="pointer-events-none absolute right-6 bottom-0 h-full w-40 opacity-20" color="bg-white" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              {b.eyebrow && <p className="eyebrow text-white">{b.eyebrow}</p>}
              <p className="mt-2 font-display text-2xl leading-snug font-bold sm:text-[1.7rem]">{b.message}</p>
            </div>
            {b.cta_url ? (
              <a
                href={b.cta_url}
                className="btn shrink-0 bg-white text-tinta hover:bg-nube"
                data-track="promo_click"
                data-location="banner"
              >
                {label} <Icon name="arrow" className="size-4" />
              </a>
            ) : (
              <WaButton
                number={site.settings.whatsapp}
                message={`Hola, Ritmo Web. Vi esto en su página: "${b.message}". Quiero más información.`}
                location="banner"
                className="btn-wa shrink-0"
              >
                {label}
              </WaButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
