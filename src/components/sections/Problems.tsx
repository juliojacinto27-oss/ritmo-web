import type { Site } from "@/lib/types";
import { list, text } from "@/lib/data";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Problems({ site }: { site: Site }) {
  const items = list(site, "problems", "items");
  if (!items.length) return null;
  return (
    <section aria-labelledby="problemas-title" className="bg-nube py-20 sm:py-24">
      <div className="container-rw">
        <SectionHeading
          id="problemas-title"
          eyebrow={text(site, "problems", "eyebrow")}
          title={text(site, "problems", "title")}
          subtitle={text(site, "problems", "subtitle")}
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((it, i) => (
            <li key={i} className="card group relative overflow-hidden p-6 sm:p-7">
              <p className="font-display text-xl leading-snug font-semibold text-tinta">{it.problem}</p>
              <div className="mt-4 flex gap-3 border-t border-linea pt-4">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-pulso-dark text-white">
                  <Icon name="check" className="size-4" />
                </span>
                <p className="leading-relaxed text-pizarra">{it.solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
