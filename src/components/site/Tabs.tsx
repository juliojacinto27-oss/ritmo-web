"use client";
import { useId, useRef, useState, type ReactNode } from "react";

type Tab = { key: string; label: string; panel: ReactNode; media?: ReactNode };

/**
 * Pestañas accesibles (flechas, Inicio y Fin). Los paneles llegan ya renderizados del servidor.
 * `media` (p. ej. un mockup pesado) solo se dibuja cuando su pestaña se abre por primera vez:
 * así la página carga menos elementos y el texto de todas las pestañas sigue en el HTML.
 */
export function Tabs({ tabs, label, mediaLayout = "" }: { tabs: Tab[]; label: string; mediaLayout?: string }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const show = (i: number) => {
    setActive(i);
    setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  };
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    show(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") focusTab(active + 1);
          else if (e.key === "ArrowLeft") focusTab(active - 1);
          else if (e.key === "Home") focusTab(0);
          else if (e.key === "End") focusTab(tabs.length - 1);
          else return;
          e.preventDefault();
        }}
      >
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => show(i)}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-[15px] font-semibold transition ${
              active === i
                ? "border-white bg-white text-tinta"
                : "border-white/20 text-niebla hover:border-white/50 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={active !== i}
          tabIndex={0}
          className="mt-10 rounded-3xl focus-visible:outline-offset-8"
        >
          {t.media === undefined ? (
            t.panel
          ) : (
            <div className={mediaLayout}>
              {seen.has(i) ? t.media : null}
              {t.panel}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
