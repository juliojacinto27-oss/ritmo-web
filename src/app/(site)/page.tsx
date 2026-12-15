import type { Metadata } from "next";
import { getSite, text } from "@/lib/data";
import { businessSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { Contact } from "@/components/sections/Contact";
import { Examples } from "@/components/sections/Examples";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Packages } from "@/components/sections/Packages";
import { Portfolio } from "@/components/sections/Portfolio";
import { Problems } from "@/components/sections/Problems";
import { Process } from "@/components/sections/Process";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { Quote } from "@/components/sections/Quote";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const title = text(site, "seo", "home_title");
  const description = text(site, "seo", "home_description");
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/" },
  };
}

export default async function HomePage() {
  const site = await getSite();
  return (
    <>
      <JsonLd data={businessSchema(site)} />
      {site.faqs.length > 0 && <JsonLd data={faqSchema(site)} />}
      <Hero site={site} />
      <Problems site={site} />
      <Services site={site} />
      <Examples site={site} />
      <PromoBanner site={site} />
      <Packages site={site} />
      <Quote site={site} />
      <Process site={site} />
      <Portfolio site={site} />
      <Testimonials site={site} />
      <Faq site={site} />
      <Contact site={site} />
    </>
  );
}
