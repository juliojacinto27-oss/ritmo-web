import Script from "next/script";

const safeId = (v: string | null | undefined, re: RegExp) => (v && re.test(v.trim()) ? v.trim() : null);

/** Google Analytics 4 y Meta Pixel. Se cargan después de que la página es interactiva. */
export function TrackingScripts({ ga4, pixel }: { ga4: string | null; pixel: string | null }) {
  const gaId = safeId(ga4 ?? process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,20}$/i);
  const pixelId = safeId(pixel ?? process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{6,20}$/);
  return (
    <>
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {pixelId && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
