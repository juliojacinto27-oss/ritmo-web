"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";

export function MobileMenu({
  items,
  whatsapp,
  message,
}: {
  items: { href: string; label: string }[];
  whatsapp: string;
  message: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-full border border-white/15 text-white"
      >
        <Icon name={open ? "close" : "menu"} className="size-5" />
        <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
      </button>
      <div
        id={id}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-tinta px-5 pt-4 pb-10"
      >
        <nav aria-label="Menú móvil">
          <ul className="divide-y divide-white/10">
            {items.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-xl font-semibold text-white"
                >
                  {n.label}
                  <Icon name="arrow" className="size-5 text-cian" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={waLink(whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-location="menu_movil"
          className="btn-wa mt-8 w-full"
          onClick={() => setOpen(false)}
        >
          <Icon name="whatsapp" className="size-5" /> Cotiza por mensaje
        </a>
      </div>
    </div>
  );
}
