import Link from "next/link";
import type { Site } from "@/lib/types";
import { list, text } from "@/lib/data";
import { generalMessage } from "@/lib/whatsapp";
import { LaptopFrame, PhoneFrame } from "@/components/mockups/Devices";
import { BoutiquePhone, CafeDesktop } from "@/components/mockups/Demos";
import { EqBars } from "@/components/site/EqBars";
import { Icon } from "@/components/site/Icon";
import { WaButton } from "@/components/site/WaButton";

export function Hero({ site }: { site: Site }) {
  const highlights = list(site, "hero", "highlights");
  return (
    <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-tinta">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] bg-[radial-gradient(closest-side,rgb(61_107_255/0.38),transparent)]"
      />
      <div className="container-rw relative grid items-center gap-14 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div>
          <p className="eyebrow-dark rounded-full border border-cian/25 bg-cian/[0.06] px-3 py-1.5 text-[11px]">
            <span className="size-1.5 rounded-full bg-cian" aria-hidden="true" />
            {text(site, "hero", "eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-[2.9rem] leading-[0.98] font-bold text-white sm:text-6xl lg:text-[4.5rem]"
          >
            {text(site, "hero", "title")}
            <EqBars
              animate
              className="ml-3 inline-flex h-[0.7em] w-[0.75em] align-baseline"
              color="bg-pulso"
            />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-niebla sm:text-xl">{text(site, "hero", "subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WaButton number={site.settings.whatsapp} message={generalMessage(site.settings)} location="hero" className="btn-wa min-h-14 px-7 text-base">
              {text(site, "hero", "cta_primary")}
            </WaButton>
            <Link href="#ejemplos" className="btn-ghost-dark min-h-14 px-7 text-base">
              {text(site, "hero", "cta_secondary")}
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          {highlights.length > 0 && (
            <ul className="mt-9 grid gap-2.5 text-[15px] text-niebla sm:grid-cols-1">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <span className="grid size-5 place-items-center rounded-full bg-cian/15 text-cian">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {h.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] pb-10 lg:pb-0">
          <LaptopFrame label="Ejemplo de página web de una cafetería en una laptop">
            <CafeDesktop />
          </LaptopFrame>
          <div className="absolute right-[-0.5rem] bottom-[-1.5rem] origin-bottom-right scale-[0.58] sm:right-[-1.5rem] sm:scale-[0.7] lg:bottom-[-3.5rem] lg:scale-[0.78]">
            <PhoneFrame label="Ejemplo de catálogo digital de una boutique en un celular">
              <BoutiquePhone />
            </PhoneFrame>
          </div>
          <div className="absolute top-[42%] left-[-0.5rem] hidden items-center gap-3 rounded-2xl border border-white/10 bg-noche/95 px-4 py-3 shadow-2xl backdrop-blur sm:flex lg:left-[-2.5rem]">
            <span className="grid size-9 place-items-center rounded-full bg-wa text-tinta">
              <Icon name="whatsapp" className="size-5" />
            </span>
            <span className="text-left">
              <span className="block text-[13px] font-semibold text-white">Nuevo pedido</span>
              <span className="block text-xs text-niebla">2 productos · por WhatsApp</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
