import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";

export const metadata: Metadata = buildMetadata("/manicura-hombre-borriol/");

export default function ManicuraHombrePage() {
  return (
    <>
      <PageHeader
        title="Manicura para hombres en Borriol"
        description="Cuidado y acabado discreto: manos limpias, cutícula trabajada e hidratación. Podemos dejar un acabado natural o mate."
      />

      <Section
        eyebrow="Servicio"
        title="Acabado natural (o mate) con detalle"
        description="La manicura masculina se centra en higiene y sensación de manos cuidadas, sin necesidad de brillo ni color si no lo deseas."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image src="/images/gallery-4.jpg" alt="Manicura masculina con acabado natural" fill className="object-cover" />
            </div>
            <CardContent>
              <ul className="space-y-2 text-sm text-wine-900/70">
                <li>• Limpieza, limado y forma natural.</li>
                <li>• Trabajo de cutícula sin agresividad.</li>
                <li>• Hidratación y recomendaciones de mantenimiento.</li>
              </ul>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">¿Para quién es?</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Para quien quiere manos cuidadas por trabajo, deporte o simplemente por estética. Es un servicio discreto, con resultado “limpio”.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">Cada cuánto reservar</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Depende del crecimiento y de tus hábitos. Si quieres mantener el look siempre perfecto, reserva cuando notes cutícula marcada o bordes irregulares.
                </p>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-3">
              <Button as="link" href="/contacto/" variant="primary">
                Reservar por WhatsApp
              </Button>
              <Button as="link" href="/servicios/" variant="secondary">
                Ver todos los servicios
              </Button>
            </div>

            <p className="text-sm text-wine-900/70">
              Si buscas un diseño especial para un evento, mira <Link href="/nail-art-borriol/" className="text-wine-800 underline">Nail Art</Link>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
