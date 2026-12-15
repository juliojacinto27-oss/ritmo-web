import type { Metadata } from "next";
import { getSite } from "@/lib/data";
import { Process } from "@/components/sections/Process";
import { Quote } from "@/components/sections/Quote";

export const metadata: Metadata = {
  title: "Cotiza tu página web en un minuto",
  description: "Responde 4 preguntas y recibe por WhatsApp la cotización de tu página web, catálogo digital, menú QR o tienda en línea.",
  alternates: { canonical: "/cotizar" },
};

export default async function CotizarPage() {
  const site = await getSite();
  return (
    <>
      <Quote site={site} headingAs="h1" />
      <Process site={site} />
    </>
  );
}
