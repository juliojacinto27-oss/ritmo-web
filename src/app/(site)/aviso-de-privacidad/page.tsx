import type { Metadata } from "next";
import { getSite } from "@/lib/data";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad integral de Ritmo Web conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default async function AvisoPage() {
  const site = await getSite();
  const s = site.settings;
  const responsable = s.legal_name || "[NOMBRE COMPLETO O RAZÓN SOCIAL DEL RESPONSABLE]";
  const correo = s.privacy_email || s.email || "[CORREO PARA DATOS PERSONALES]";
  const domicilio = `${s.location}, México`;

  return (
    <>
      <PageHero title="Aviso de privacidad" subtitle="Aviso de privacidad integral" crumbs={[{ href: "/aviso-de-privacidad", label: "Aviso de privacidad" }]} />
      <section className="bg-white py-14 sm:py-20">
        <article className="container-rw max-w-3xl space-y-8 text-[16.5px] leading-relaxed text-pizarra [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-tinta [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-tinta">
          <p className="text-sm">Última actualización: 15 de diciembre de 2026.</p>

          <div>
            <h2>1. ¿Quién es el responsable de tus datos?</h2>
            <p>
              <strong>{responsable}</strong>, quien opera comercialmente como <strong>Ritmo Web</strong>, con domicilio en {domicilio}, es
              responsable del uso y protección de tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión
              de los Particulares (en adelante, “la Ley”) y demás normativa aplicable.
            </p>
          </div>

          <div>
            <h2>2. ¿Qué datos personales recabamos?</h2>
            <p>Cuando llenas nuestro cotizador o formulario de contacto, o nos escribes por WhatsApp o redes sociales, podemos recabar:</p>
            <ul className="mt-3 space-y-1">
              <li>Nombre.</li>
              <li>Nombre, giro y ciudad de tu negocio.</li>
              <li>Número de teléfono o WhatsApp.</li>
              <li>Los servicios que te interesan y la información que nos compartas en tu mensaje.</li>
              <li>Datos técnicos de navegación (por ejemplo, tipo de navegador y un identificador cifrado de tu conexión para prevenir spam).</li>
            </ul>
            <p className="mt-3">
              <strong>No recabamos datos personales sensibles</strong> ni datos financieros a través de este sitio. Te pedimos no incluirlos en
              tus mensajes.
            </p>
          </div>

          <div>
            <h2>3. ¿Para qué usamos tus datos?</h2>
            <p>
              <strong>Finalidades primarias</strong> (necesarias para atender tu solicitud):
            </p>
            <ul className="mt-2 space-y-1">
              <li>Responder tu solicitud de información y enviarte la cotización.</li>
              <li>Contactarte por WhatsApp, teléfono o el medio que nos indiques para dar seguimiento.</li>
              <li>En su caso, prestar los servicios que contrates, facturar y darte soporte.</li>
            </ul>
            <p className="mt-3">
              <strong>Finalidades secundarias</strong> (no son necesarias para atenderte):
            </p>
            <ul className="mt-2 space-y-1">
              <li>Enviarte promociones, convocatorias o novedades de Ritmo Web.</li>
              <li>Elaborar estadísticas internas sobre el interés en nuestros servicios.</li>
            </ul>
            <p className="mt-3">
              Si no deseas que usemos tus datos para las finalidades secundarias, escríbenos a <strong>{correo}</strong>. Tu negativa no será
              motivo para dejar de atenderte.
            </p>
          </div>

          <div>
            <h2>4. ¿Con quién compartimos tus datos?</h2>
            <p>
              No vendemos ni rentamos tus datos. Para operar este sitio usamos proveedores que tratan la información por cuenta nuestra
              (encargados), como servicios de hospedaje y base de datos en la nube, y herramientas de medición de visitas. Estos proveedores
              pueden ubicarse fuera de México y están obligados a proteger la información. Solo compartiremos tus datos con autoridades cuando
              la ley lo exija.
            </p>
          </div>

          <div>
            <h2>5. ¿Cómo puedes ejercer tus derechos ARCO?</h2>
            <p>
              Tienes derecho a <strong>Acceder</strong> a tus datos, <strong>Rectificarlos</strong>, <strong>Cancelarlos</strong> u{" "}
              <strong>Oponerte</strong> a su uso (derechos ARCO), así como a <strong>revocar tu consentimiento</strong>. Para hacerlo, envía
              un correo a <strong>{correo}</strong> con:
            </p>
            <ul className="mt-2 space-y-1">
              <li>Tu nombre y un medio para responderte.</li>
              <li>Un documento que acredite tu identidad (o la de tu representante).</li>
              <li>La descripción clara de los datos y del derecho que quieres ejercer.</li>
            </ul>
            <p className="mt-3">
              Te responderemos en un plazo máximo de 20 días hábiles y, si procede, haremos efectiva tu solicitud dentro de los 15 días
              hábiles siguientes, conforme a la Ley.
            </p>
          </div>

          <div>
            <h2>6. ¿Cómo puedes limitar el uso de tus datos?</h2>
            <p>
              Puedes pedirnos en cualquier momento, al mismo correo, que dejemos de enviarte promociones. También puedes inscribirte en el
              Registro Público para Evitar Publicidad (REPEP) de la PROFECO.
            </p>
          </div>

          <div>
            <h2>7. Cookies y tecnologías de rastreo</h2>
            <p>
              Este sitio puede usar cookies y herramientas como Google Analytics, Vercel Analytics y el Pixel de Meta para saber cuántas
              personas lo visitan, qué secciones consultan y si dan clic en los botones de contacto. Esta información es estadística y no la
              usamos para identificarte. Puedes desactivar las cookies desde la configuración de tu navegador.
            </p>
          </div>

          <div>
            <h2>8. Cambios a este aviso</h2>
            <p>
              Podemos actualizar este aviso por cambios en la ley o en nuestros servicios. Siempre publicaremos la versión vigente en esta
              página, con su fecha de actualización.
            </p>
          </div>

          <div>
            <h2>9. Autoridad</h2>
            <p>
              Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes acudir ante la autoridad competente en
              materia de protección de datos personales en México.
            </p>
          </div>
        </article>
      </section>
    </>
  );
}
