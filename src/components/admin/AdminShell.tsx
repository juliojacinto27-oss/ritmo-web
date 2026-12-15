"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { Icon } from "@/components/site/Icon";
import { Logo } from "@/components/site/Logo";
import { ADMIN_NAV } from "./nav";
import { PublishBar } from "./PublishBar";
import { Toaster } from "./toast";

export function AdminShell({
  children,
  role,
  email,
  lastPublished,
}: {
  children: ReactNode;
  role: "admin" | "editor";
  email: string;
  lastPublished: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const items = ADMIN_NAV.filter((n) => !n.adminOnly || role === "admin");
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const logout = async () => {
    await getBrowserClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  };

  const nav = (
    <nav aria-label="Panel">
      <ul className="space-y-1">
        {items.map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition ${
                isActive(n.href) ? "bg-white text-tinta" : "text-niebla hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon name={n.icon} className="size-5" />
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  const account = (
    <div className="border-t border-white/10 pt-4 text-sm">
      <p className="truncate text-niebla" title={email}>
        {email}
      </p>
      <p className="mt-0.5 text-xs font-semibold tracking-wider text-cian uppercase">{role === "admin" ? "Administrador" : "Editor"}</p>
      <div className="mt-3 flex gap-3">
        <Link href="/admin/nueva-contrasena" className="text-niebla underline-offset-2 hover:text-white hover:underline">
          Contraseña
        </Link>
        <button type="button" onClick={logout} className="text-niebla underline-offset-2 hover:text-white hover:underline">
          Salir
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-nube">
      {/* Barra lateral (computadora) */}
      <aside className="on-dark fixed inset-y-0 left-0 hidden w-64 flex-col gap-6 bg-tinta p-5 lg:flex">
        <Link href="/admin" aria-label="Panel de Ritmo Web">
          <Logo size={32} />
        </Link>
        <div className="flex-1 overflow-y-auto">{nav}</div>
        {account}
      </aside>

      {/* Encabezado (celular) */}
      <header className="on-dark sticky top-0 z-40 flex h-14 items-center justify-between bg-tinta px-4 lg:hidden">
        <Link href="/admin" aria-label="Panel de Ritmo Web">
          <Logo size={28} />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="admin-menu"
          className="grid size-10 place-items-center rounded-full border border-white/15 text-white"
        >
          <Icon name={open ? "close" : "menu"} className="size-5" />
          <span className="sr-only">Menú</span>
        </button>
      </header>
      <div id="admin-menu" hidden={!open} className="on-dark fixed inset-x-0 top-14 bottom-0 z-40 space-y-6 overflow-y-auto bg-tinta p-5 lg:hidden">
        {nav}
        {account}
      </div>

      <div className="lg:pl-64">
        <PublishBar lastPublished={lastPublished} />
        <main className="mx-auto max-w-5xl px-4 pt-6 pb-28 sm:px-6">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
