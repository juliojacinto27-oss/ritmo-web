import { getSite } from "@/lib/data";
import { ClickTracker } from "@/components/site/ClickTracker";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PreviewBar } from "@/components/site/PreviewBar";
import { TrackingScripts } from "@/components/site/TrackingScripts";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const site = await getSite();
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-full bg-white px-4 py-2 font-semibold text-tinta focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <PreviewBar site={site} />
      <Header site={site} />
      <main id="contenido">{children}</main>
      <Footer site={site} />
      <WhatsAppFloat site={site} />
      <ClickTracker />
      {!site.isPreview && <TrackingScripts ga4={site.settings.ga4_id} pixel={site.settings.meta_pixel_id} />}
    </>
  );
}
