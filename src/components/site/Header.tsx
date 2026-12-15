import Link from "next/link";
import type { Site } from "@/lib/types";
import { generalMessage } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NAV } from "./nav";
import { WaButton } from "./WaButton";

export function Header({ site }: { site: Site }) {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-tinta/95 backdrop-blur-lg">
      <div className="container-rw flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0">
          <Logo size={34} />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[14.5px] font-medium text-niebla">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="rounded-full px-3 py-2 transition hover:bg-white/5 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WaButton
            number={site.settings.whatsapp}
            message={generalMessage(site.settings)}
            location="header"
            className="btn-primary hidden min-h-10 px-5 text-sm sm:inline-flex"
          >
            Cotiza por mensaje
          </WaButton>
          <MobileMenu items={NAV} whatsapp={site.settings.whatsapp} message={generalMessage(site.settings)} />
        </div>
      </div>
    </header>
  );
}
