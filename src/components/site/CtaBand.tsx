import Link from "next/link";
import type { Site } from "@/lib/types";
import { generalMessage } from "@/lib/whatsapp";
import { EqBars } from "./EqBars";
import { WaButton } from "./WaButton";

export function CtaBand({ site, title = "¿Listo para ponerle ritmo a tu negocio?", message }: { site: Site; title?: string; message?: string }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-rw">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-tinta px-7 py-12 sm:px-12">
          <EqBars className="pointer-events-none absolute right-10 bottom-0 h-full w-44 opacity-30" animate />
          <div className="relative max-w-xl">
            <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-niebla">Escríbenos y en minutos te decimos qué te conviene y cuánto cuesta.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WaButton number={site.settings.whatsapp} message={message ?? generalMessage(site.settings)} location="cta_final">
                Cotiza por mensaje
              </WaButton>
              <Link href="/cotizar" className="btn-ghost-dark">
                Usar el cotizador
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
