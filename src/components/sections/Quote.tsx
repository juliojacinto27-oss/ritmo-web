import type { Site } from "@/lib/types";
import { text } from "@/lib/data";
import { QuoteWizard } from "@/components/site/QuoteWizard";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Quote({ site, headingAs = "h2" }: { site: Site; headingAs?: "h1" | "h2" }) {
  return (
    <section id="cotizador" aria-labelledby="cotizador-title" className="on-dark relative overflow-hidden bg-tinta py-20 sm:py-24">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
      <div className="container-rw relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading
          as={headingAs}
          id="cotizador-title"
          tone="dark"
          eyebrow={text(site, "quote", "eyebrow")}
          title={text(site, "quote", "title")}
          subtitle={text(site, "quote", "subtitle")}
        />
        <div className="card-dark relative p-6 sm:p-8">
          <QuoteWizard services={site.services.map((s) => s.name)} whatsapp={site.settings.whatsapp}
            headingLevel={headingAs === "h1" ? "h2" : "h3"}
          />
        </div>
      </div>
    </section>
  );
}
