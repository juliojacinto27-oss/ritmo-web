import type { Site } from "@/lib/types";
import { text } from "@/lib/data";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Faq({ site }: { site: Site }) {
  if (!site.faqs.length) return null;
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="bg-nube py-20 sm:py-24">
      <div className="container-rw grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          id="faq-title"
          eyebrow={text(site, "faq", "eyebrow")}
          title={text(site, "faq", "title")}
          subtitle={text(site, "faq", "subtitle")}
        />
        <div className="space-y-3">
          {site.faqs.map((f, i) => (
            <details key={f.id} className="group card px-6 open:border-pulso/30" open={i === 0}>
              <summary className="flex items-center justify-between gap-4 py-5 font-display text-lg font-semibold">
                {f.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-nube text-pulso-dark transition group-open:rotate-45">
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p className="-mt-1 pb-6 leading-relaxed whitespace-pre-line text-pizarra">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
