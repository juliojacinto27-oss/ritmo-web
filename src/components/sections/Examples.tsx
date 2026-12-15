import type { MockupKind, Site } from "@/lib/types";
import { text } from "@/lib/data";
import { PhoneFrame } from "@/components/mockups/Devices";
import { MockupScreen } from "@/components/mockups/Demos";
import { Icon } from "@/components/site/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Tabs } from "@/components/site/Tabs";
import { WaButton } from "@/components/site/WaButton";

const EXAMPLES: { key: MockupKind; label: string; business: string; title: string; points: string[] }[] = [
  {
    key: "cafe",
    label: "Restaurantes",
    business: "restaurante o cafetería",
    title: "Menú digital con pedido por WhatsApp",
    points: [
      "Menú por categorías con fotos y precios",
      "Código QR para las mesas, listo para imprimir",
      "Pedidos a domicilio que llegan completos a tu WhatsApp",
      "Cambias precios sin reimprimir nada",
    ],
  },
  {
    key: "boutique",
    label: "Tiendas",
    business: "tienda",
    title: "Catálogo digital que vende por ti",
    points: [
      "Productos con foto, precio y tallas o colores",
      "Buscador y colecciones para encontrar rápido",
      "Tus clientas te mandan el pedido armado",
      "Un enlace para tus estados, grupos y redes",
    ],
  },
  {
    key: "barber",
    label: "Barberías y estéticas",
    business: "barbería o estética",
    title: "Agenda de citas sin llamadas",
    points: [
      "Servicios con duración y precio",
      "Tus clientes eligen día y hora disponibles",
      "Menos mensajes para agendar y menos citas olvidadas",
      "Botón para dejar reseña en Google",
    ],
  },
  {
    key: "pro",
    label: "Servicios profesionales",
    business: "despacho o consultorio",
    title: "Presencia profesional que da confianza",
    points: [
      "Tus servicios explicados en palabras sencillas",
      "Botón para agendar asesoría o escribir por WhatsApp",
      "Ubicación, horarios y datos de contacto",
      "Preparada para aparecer en Google",
    ],
  },
];

export function Examples({ site }: { site: Site }) {
  return (
    <section id="ejemplos" aria-labelledby="ejemplos-title" className="cv-auto on-dark relative overflow-hidden bg-tinta py-20 sm:py-24">
      <div aria-hidden="true" className="absolute bottom-[-20rem] left-[-10rem] h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgb(61_107_255/0.3),transparent)]" />
      <div className="container-rw relative">
        <SectionHeading
          id="ejemplos-title"
          tone="dark"
          eyebrow={text(site, "examples", "eyebrow")}
          title={text(site, "examples", "title")}
          subtitle={text(site, "examples", "subtitle")}
        />
        <div className="mt-10">
          <Tabs
            label="Ejemplos por tipo de negocio"
            mediaLayout="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16"
            tabs={EXAMPLES.map((ex) => ({
              key: ex.key,
              label: ex.label,
              media: (
                <div className="relative mx-auto">
                  <div aria-hidden="true" className="absolute inset-x-6 top-10 bottom-0 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(61_107_255/0.45),transparent)]" />
                  <PhoneFrame label={`Ejemplo de página para ${ex.business} en un celular`} className="relative">
                    <MockupScreen kind={ex.key} />
                  </PhoneFrame>
                </div>
              ),
              panel: (
                <div>
                  <p className="eyebrow-dark">Ejemplo · {ex.label}</p>
                  <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{ex.title}</h3>
                  <ul className="mt-6 space-y-3">
                    {ex.points.map((p) => (
                      <li key={p} className="flex gap-3 text-niebla">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-pulso/20 text-cian">
                          <Icon name="check" className="size-3.5" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <WaButton
                    number={site.settings.whatsapp}
                    message={`Hola, Ritmo Web. Tengo un(a) ${ex.business} y me gustó el ejemplo. ¿Me pueden cotizar algo así?`}
                    location="ejemplos"
                    item={ex.label}
                    className="btn-wa mt-8"
                  >
                    Quiero algo así
                  </WaButton>
                </div>
              ),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
