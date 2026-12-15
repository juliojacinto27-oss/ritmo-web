import type { Package, Site } from "@/lib/types";
import { text } from "@/lib/data";
import { effectivePrice, formatDateLong, formatPrice, promoActive } from "@/lib/format";
import { packageMessage } from "@/lib/whatsapp";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WaButton } from "@/components/site/WaButton";

function Price({ p, now, dark }: { p: Package; now: number; dark: boolean }) {
  const promo = promoActive(p, now);
  const price = effectivePrice(p, now);
  if (price == null) return <p className="mt-6 font-display text-3xl font-bold">A cotizar</p>;
  return (
    <div className="mt-6">
      {promo && (
        <p className={`text-sm ${dark ? "text-niebla" : "text-pizarra"}`}>
          Precio regular <s>{formatPrice(p.regular_price)}</s>
        </p>
      )}
      <p className="flex items-baseline gap-1.5">
        <span className="font-display text-[2.75rem] leading-none font-bold tracking-tight">{formatPrice(price)}</span>
        <span className={`text-sm ${dark ? "text-niebla" : "text-pizarra"}`}>MXN{p.price_suffix ? ` ${p.price_suffix}` : ""}</span>
      </p>
      {promo && (
        <p className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${dark ? "bg-cian/15 text-cian" : "bg-pulso-dark/10 text-pulso-dark"}`}>
          {p.promo_ends_at ? `Promoción hasta el ${formatDateLong(p.promo_ends_at)}` : "Precio de promoción"}
        </p>
      )}
    </div>
  );
}

function PackageCard({ p, site, H }: { p: Package; site: Site; H: "h2" | "h3" }) {
  const dark = p.is_featured;
  const price = effectivePrice(p, site.now);
  return (
    <li
      className={`relative flex flex-col rounded-3xl p-7 ${
        dark
          ? "on-dark bg-tinta text-white shadow-[0_30px_60px_-30px_rgba(10,19,48,0.8)] ring-2 ring-pulso lg:-my-4 lg:py-11"
          : "border border-linea bg-white text-tinta"
      }`}
    >
      {p.badge && (
        <span className="absolute -top-3.5 left-7 rounded-full bg-pulso-dark px-3.5 py-1.5 text-xs font-bold tracking-wide text-white uppercase">
          {p.badge}
        </span>
      )}
      <H className="text-2xl font-bold">{p.name}</H>
      {p.tagline && <p className={`mt-1.5 ${dark ? "text-niebla" : "text-pizarra"}`}>{p.tagline}</p>}
      <Price p={p} now={site.now} dark={dark} />
      <ul className="mt-7 space-y-3 text-[15px]">
        {p.features.map((f) => (
          <li key={f} className="flex gap-3">
            <Icon name="check" className={`mt-0.5 size-5 shrink-0 ${dark ? "text-cian" : "text-pulso-dark"}`} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      {p.delivery_time && (
        <p className={`mt-6 flex items-center gap-2 text-sm font-medium ${dark ? "text-niebla" : "text-pizarra"}`}>
          <Icon name="clock" className="size-4" /> Entrega en {p.delivery_time}
        </p>
      )}
      <div className="mt-auto pt-7">
        <WaButton
          number={site.settings.whatsapp}
          message={packageMessage(p.name, price != null ? formatPrice(price) : undefined)}
          location="paquetes"
          item={p.name}
          className="btn-wa w-full"
        >
          Quiero este paquete
        </WaButton>
      </div>
    </li>
  );
}

export function Packages({ site, headingAs = "h2" }: { site: Site; headingAs?: "h1" | "h2" }) {
  const main = site.packages.filter((p) => p.kind === "package");
  const maintenance = site.packages.filter((p) => p.kind === "maintenance");
  if (!main.length && !maintenance.length) return null;
  const H = headingAs === "h1" ? "h2" : "h3";
  return (
    <section id="paquetes" aria-labelledby="paquetes-title" className="bg-nube py-20 sm:py-24">
      <div className="container-rw">
        <SectionHeading
          as={headingAs}
          id="paquetes-title"
          align="center"
          eyebrow={text(site, "packages", "eyebrow")}
          title={text(site, "packages", "title")}
          subtitle={text(site, "packages", "subtitle")}
        />
        <ul className={`mt-14 grid gap-6 lg:items-stretch ${main.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {main.map((p) => (
            <PackageCard key={p.id} p={p} site={site} H={H} />
          ))}
        </ul>

        {maintenance.map((m) => {
          const price = effectivePrice(m, site.now);
          return (
            <div key={m.id} className="card mt-10 grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <H className="text-xl font-bold">{m.name}</H>
                {m.tagline && <p className="mt-1 text-pizarra">{m.tagline}</p>}
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Icon name="check" className="size-4 text-pulso-dark" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <p className="font-display text-3xl font-bold">
                  {price != null ? formatPrice(price) : "A cotizar"}
                  <span className="text-base font-medium text-pizarra"> {m.price_suffix}</span>
                </p>
                <WaButton
                  number={site.settings.whatsapp}
                  message={packageMessage(m.name)}
                  location="paquetes"
                  item={m.name}
                  className="btn-ghost"
                >
                  Me interesa
                </WaButton>
              </div>
            </div>
          );
        })}

        {site.addons.length > 0 && (
          <div className="mt-12">
            <H className="text-xl font-bold">{text(site, "packages", "addons_title")}</H>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {site.addons.map((a) => (
                <li key={a.id} className="rounded-2xl border border-linea bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold">{a.name}</p>
                    {a.price != null && <p className="shrink-0 font-semibold text-pulso-dark">{formatPrice(a.price)}</p>}
                  </div>
                  {a.description && <p className="mt-1.5 text-sm leading-relaxed text-pizarra">{a.description}</p>}
                  {a.price_note && <p className="mt-2 text-xs font-medium text-pizarra">{a.price_note}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {text(site, "packages", "note") && (
          <p className="mt-8 text-center text-sm text-pizarra">{text(site, "packages", "note")}</p>
        )}
      </div>
    </section>
  );
}
