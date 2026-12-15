"use client";
import { Children, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

/** Carrusel con desplazamiento nativo (deslizar en celular) y botones accesibles. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <div className="mt-10" role="region" aria-roledescription="carrusel" aria-label={label}>
      <ul ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        {items.map((child, i) => (
          <li
            key={i}
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${items.length}`}
            className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
          >
            {child}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="mt-6 flex gap-2">
          <button type="button" onClick={() => move(-1)} className="grid size-11 place-items-center rounded-full border border-linea hover:border-tinta/40">
            <Icon name="arrow" className="size-5 rotate-180" />
            <span className="sr-only">Anterior</span>
          </button>
          <button type="button" onClick={() => move(1)} className="grid size-11 place-items-center rounded-full border border-linea hover:border-tinta/40">
            <Icon name="arrow" className="size-5" />
            <span className="sr-only">Siguiente</span>
          </button>
        </div>
      )}
    </div>
  );
}
