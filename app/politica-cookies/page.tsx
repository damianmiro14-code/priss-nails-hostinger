import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata("/politica-cookies/"),
  title: "Política de cookies"
};

export default function Page() {
  return (
    <>
      <PageHeader title="Política de cookies" description="Documento informativo. Sustituye los campos marcados como TODO con datos reales." />
      <Container>
        <div className="pb-16 rounded-xl2 border border-wine-900/10 bg-white/70 p-6 shadow-soft mdx">
          <p>Este sitio está diseñado para funcionar con el mínimo de cookies posible.</p>

          <h2>Cookies técnicas</h2>
          <p>Podemos usar cookies estrictamente necesarias para el funcionamiento básico del sitio (por ejemplo, preferencias técnicas). No requieren consentimiento.</p>

          <h2>Cookies de terceros</h2>
          <p>Por defecto, evitamos cargar servicios que instalen cookies automáticamente. Si añades un mapa embebido o analítica, deberás actualizar esta política y, si aplica, implementar un banner de consentimiento.</p>

          <h2>Cómo gestionar cookies</h2>
          <p>Puedes eliminar o bloquear cookies desde la configuración de tu navegador. Ten en cuenta que algunas funciones podrían verse afectadas.</p>

          <p className="text-xs text-wine-900/60 mt-6">
            TODO: si activas Google Analytics, Meta Pixel u otros, detalla proveedor, finalidad, duración y cómo revocar consentimiento.
          </p>

        </div>
      </Container>
    </>
  );
}
