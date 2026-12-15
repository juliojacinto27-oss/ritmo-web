import type { Site } from "@/lib/types";
import { list, text } from "@/lib/data";
import { SectionHeading } from "@/components/site/SectionHeading";

const DESKTOP_H = ["h-28", "h-40", "h-52", "h-64"];
const MOBILE_H = ["h-12", "h-16", "h-20", "h-24"];

export function Process({ site }: { site: Site }) {
  const steps = list(site, "process", "steps");
  if (!steps.length) return null;
  return (
    <section id="como-trabajamos" aria-labelledby="proceso-title" className="bg-white py-20 sm:py-24">
      <div className="container-rw">
        <SectionHeading
          id="proceso-title"
          eyebrow={text(site, "process", "eyebrow")}
          title={text(site, "process", "title")}
          subtitle={text(site, "process", "subtitle")}
        />
        {/* Escritorio: las barras del logo que suben */}
        <ol className="mt-14 hidden items-start gap-6 md:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0,1fr))` }}>
          {steps.map((s, i) => (
            <li key={i} className="flex flex-col">
              <div className="flex h-64 items-end border-b border-linea">
                <div
                  className={`${DESKTOP_H[Math.min(i, 3)]} relative w-full overflow-hidden rounded-t-[1.75rem] bg-gradient-to-b from-pulso to-pulso-dark p-5 text-white`}
                >
                  <span className="font-display text-5xl leading-none font-bold">{i + 1}</span>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-tinta/25 to-transparent" />
                </div>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-pizarra">{s.text}</p>
            </li>
          ))}
        </ol>
        {/* Celular */}
        <ol className="mt-10 space-y-5 md:hidden">
          {steps.map((s, i) => (
            <li key={i} className="flex items-end gap-4">
              <div className="flex w-14 shrink-0 justify-center">
                <div
                  className={`${MOBILE_H[Math.min(i, 3)]} flex w-12 items-start justify-center rounded-t-2xl rounded-b-md bg-gradient-to-b from-pulso to-pulso-dark pt-2 font-display text-xl font-bold text-white`}
                >
                  {i + 1}
                </div>
              </div>
              <div className="pb-1">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-pizarra">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
