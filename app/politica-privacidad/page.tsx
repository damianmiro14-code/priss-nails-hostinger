import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata("/politica-privacidad/"),
  title: "PolÃ­tica de privacidad"
};

export default function Page() {
  return (
    <>
      <PageHeader title="PolÃ­tica de privacidad" description="Documento informativo. Sustituye los campos marcados como TODO con datos reales." />
      <Container>
        <div className="pb-16 rounded-xl2 border border-wine-900/10 bg-white/70 p-6 shadow-soft mdx">
          <p>En esta web minimizamos el tratamiento de datos. La vÃ­a principal de contacto es WhatsApp.</p>

          <h2>Responsable del tratamiento</h2>
          <p><em>TODO: Titular / razÃ³n social</em> (comercial: Pris&apos;s Nails).</p>

          <h2>Datos que se tratan</h2>
          <ul>
            <li>Datos que nos envÃ­as por WhatsApp (nombre, preferencias de cita, referencias de diseÃ±o si las aportas).</li>
            <li>Si habilitas email, los datos enviados por correo.</li>
          </ul>

          <h2>Finalidad</h2>
          <ul>
            <li>Gestionar reservas y atenciÃ³n al cliente.</li>
            <li>Responder consultas.</li>
          </ul>

          <h2>Base jurÃ­dica</h2>
          <p>EjecuciÃ³n de medidas precontractuales/contractuales y tu consentimiento cuando corresponda.</p>

          <h2>ConservaciÃ³n</h2>
          <p>Conservamos los datos el tiempo necesario para atender la relaciÃ³n y obligaciones legales aplicables.</p>

          <h2>Derechos</h2>
          <p>Puedes solicitar acceso, rectificaciÃ³n, supresiÃ³n, oposiciÃ³n, limitaciÃ³n o portabilidad. <em>TODO: indicar email/medio para ejercer derechos</em>.</p>

          <h2>Terceros</h2>
          <p>WhatsApp es un servicio de terceros. Al contactar, aceptas sus condiciones y polÃ­ticas.</p>

        </div>
      </Container>
    </>
  );
}

