import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata("/aviso-legal/"),
  title: "Aviso legal"
};

export default function Page() {
  return (
    <>
      <PageHeader title="Aviso legal" description="Documento informativo. Sustituye los campos marcados como TODO con datos reales." />
      <Container>
        <div className="pb-16 rounded-xl2 border border-wine-900/10 bg-white/70 p-6 shadow-soft mdx">
          <p><strong>Prestador del servicio:</strong> <em>TODO: Nombre legal o titular</em> (comercial: Pris&apos;s Nails).</p>
          <p><strong>Contacto:</strong> Tel/WhatsApp 608 333 912 Â· <em>TODO: Email real</em>.</p>
          <p><strong>UbicaciÃ³n:</strong> Borriol (CastellÃ³n, EspaÃ±a). <em>TODO: DirecciÃ³n completa si es pÃºblica</em>.</p>

          <h2>Objeto</h2>
          <p>Este sitio web tiene carÃ¡cter informativo y de contacto para reservas de servicios de manicura.</p>

          <h2>Propiedad intelectual</h2>
          <p>Los contenidos, textos e imÃ¡genes del sitio pertenecen a sus respectivos titulares. Queda prohibida su reproducciÃ³n sin autorizaciÃ³n.</p>

          <h2>Responsabilidad</h2>
          <p>No nos hacemos responsables del uso indebido del contenido ni de enlaces a terceros. Podemos modificar el contenido sin previo aviso.</p>

          <h2>Enlaces</h2>
          <p>Si enlazamos a servicios externos (por ejemplo, WhatsApp o Google Maps), se aplican sus condiciones y polÃ­ticas.</p>

        </div>
      </Container>
    </>
  );
}

