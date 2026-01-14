import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { zones } from "@/data/zones";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";

export const metadata: Metadata = buildMetadata("/zonas/");

export default function ZonasPage() {
  return (
    <>
      <PageHeader
        title="Manicura en Borriol y alrededores"
        description="Si vienes desde Castellón de la Plana, Vila-real, Almassora o Benicàssim, puedes reservar por WhatsApp y ajustamos tu cita según tu disponibilidad."
      />

      <Section
        eyebrow="Zonas"
        title="Atención a clientes de Borriol y alrededores"
        description="Contenido útil y sin exageraciones: te ayudamos a planificar tu cita y a elegir el servicio adecuado."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {zones.map((z) => (
            <Card key={z.name}>
              <CardContent>
                <h3 className="font-semibold text-wine-900">{z.name}</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">{z.text}</p>
                <div className="mt-4">
                  <Link href="/servicios/" className="text-sm text-wine-800 underline">
                    Ver servicios
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button as="link" href="/contacto/" variant="primary">
            Contacto y reserva
          </Button>
          <Button as="link" href="/" variant="secondary">
            Volver a inicio
          </Button>
        </div>
      </Section>
    </>
  );
}
