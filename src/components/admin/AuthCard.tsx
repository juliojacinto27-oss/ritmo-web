import type { ReactNode } from "react";
import { hasSupabase } from "@/lib/env";
import { Logo } from "@/components/site/Logo";
import { EqBars } from "@/components/site/EqBars";

export function AuthCard({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <main className="on-dark relative grid min-h-dvh place-items-center overflow-hidden bg-tinta px-4 py-10">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <EqBars className="pointer-events-none absolute right-8 bottom-0 h-64 w-52 opacity-20" />
      <div className="relative w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-3xl bg-white p-6 text-tinta shadow-2xl sm:p-8">
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="mt-1 mb-6 text-sm text-pizarra">{subtitle}</p>}
          {!hasSupabase() ? <SetupNotice /> : children}
        </div>
      </div>
    </main>
  );
}

export function SetupNotice() {
  return (
    <div className="rounded-2xl bg-nube p-4 text-sm leading-relaxed text-pizarra">
      <p className="font-semibold text-tinta">El panel aún no está conectado a Supabase.</p>
      <p className="mt-1">
        Agrega <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> y <code>SUPABASE_SERVICE_ROLE_KEY</code> en las
        variables de entorno (ver README, sección 3) y vuelve a desplegar.
      </p>
    </div>
  );
}
