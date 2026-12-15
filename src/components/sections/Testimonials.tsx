import Image from "next/image";
import type { Site } from "@/lib/types";
import { text } from "@/lib/data";
import { mediaUrl } from "@/lib/env";
import { Carousel } from "@/components/site/Carousel";
import { SectionHeading } from "@/components/site/SectionHeading";

/** Solo testimonios reales cargados desde el panel. Si no hay, la sección no aparece. */
export function Testimonials({ site }: { site: Site }) {
  if (!site.testimonials.length) return null;
  return (
    <section aria-labelledby="testimonios-title" className="bg-white py-20 sm:py-24">
      <div className="container-rw">
        <SectionHeading
          id="testimonios-title"
          eyebrow={text(site, "testimonials", "eyebrow")}
          title={text(site, "testimonials", "title")}
          subtitle={text(site, "testimonials", "subtitle")}
        />
        <Carousel label="Testimonios de clientes">
          {site.testimonials.map((t) => (
            <figure key={t.id} className="card flex h-full flex-col p-7">
              <svg viewBox="0 0 32 24" className="h-6 w-8 text-pulso-dark" fill="currentColor" aria-hidden="true">
                <path d="M0 24V14C0 6 4 1.3 12 0l1.5 3.4C9 5 7 7.7 7 11h6v13zm18 0V14c0-8 4-12.7 12-14l1.5 3.4C27 5 25 7.7 25 11h6v13z" />
              </svg>
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-tinta">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo_path ? (
                  <Image src={mediaUrl(t.photo_path)!} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-pulso-dark font-display font-bold text-white">
                    {t.author_name.charAt(0)}
                  </span>
                )}
                <span>
                  <span className="block font-semibold">{t.author_name}</span>
                  {t.business_name && <span className="block text-sm text-pizarra">{t.business_name}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
