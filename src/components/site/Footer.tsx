import Link from "next/link";
import type { Site } from "@/lib/types";
import { text } from "@/lib/data";
import { EqBars } from "./EqBars";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { NAV } from "./nav";
import { SocialLinks } from "./SocialLinks";

export function Footer({ site }: { site: Site }) {
  const year = new Date(site.now).getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-tinta text-niebla">
      <EqBars className="pointer-events-none absolute -right-6 bottom-0 h-56 w-64 opacity-[0.07]" color="bg-white" />
      <div className="container-rw relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 font-display text-lg font-semibold text-white">Ponle ritmo a tu negocio.</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">{text(site, "footer", "about")}</p>
          <p className="mt-4 flex items-center gap-2 text-sm">
            <Icon name="pin" className="size-4 text-cian" /> {site.settings.location} · En línea para todo México
          </p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="font-display text-sm font-semibold text-white">Navegación</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cotizar" className="hover:text-white">
                Cotizador
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-semibold text-white">Síguenos</h2>
          <SocialLinks settings={site.settings} className="mt-3" />
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              <Link href="/aviso-de-privacidad" className="hover:text-white">
                Aviso de privacidad
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-rw flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Ritmo Web. Todos los derechos reservados.</p>
          <p>Hecho en Lázaro Cárdenas, Michoacán.</p>
        </div>
      </div>
    </footer>
  );
}
