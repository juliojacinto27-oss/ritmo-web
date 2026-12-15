import Link from "next/link";
import type { ReactNode } from "react";
import { EqBars } from "./EqBars";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string | null;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-tinta">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,rgb(61_107_255/0.38),transparent)]" />
      <EqBars className="pointer-events-none absolute right-8 bottom-0 hidden h-40 w-36 opacity-25 md:inline-flex" />
      <div className="container-rw relative py-14 sm:py-20">
        {crumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-niebla">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Inicio
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow-dark">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[2.4rem] leading-[1.04] font-bold text-white sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-niebla sm:text-xl">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
