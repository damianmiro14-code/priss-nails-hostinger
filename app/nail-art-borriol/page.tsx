import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";

export const metadata: Metadata = buildMetadata("/nail-art-borriol/");

export default function NailArtPage() {
  return (
    <>
      <PageHeader
        title="Nail Art en Borriol"
        description="Diseños personalizados y acabados elegantes: del minimalista al más elaborado. Envíanos una referencia por WhatsApp para preparar tu cita."
      />

      <Section
        eyebrow="Qué incluye"
        title="Diseño a medida"
        description="Trabajamos el nail art según tu estilo, temporada u ocasión. Para un resultado premium, la clave es preparar tiempo y detalles."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image src="/images/gallery-3.jpg" alt="Inspiración de nail art" fill className="object-cover" />
            </div>
            <CardContent>
              <ul className="space-y-2 text-sm text-wine-900/70">
                <li>• Inspiración: nos puedes enviar una foto o idea.</li>
                <li>• Opciones minimalistas o más detalladas, según el tiempo.</li>
                <li>• Recomendación de forma y acabado para tu mano.</li>
              </ul>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">Cómo reservar nail art</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Para nail art, lo ideal es reservar indicando el tipo de diseño (minimal, french, detalles, etc.) y enviarnos una referencia.
                  Así ajustamos tiempos y te confirmamos disponibilidad.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">Consejo rápido</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Si quieres un resultado especialmente “premium”, prioriza: cutícula bien trabajada, simetría y un detalle principal (en lugar de muchos detalles pequeños).
                </p>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-3">
              <Button as="link" href="/contacto/" variant="primary">
                Reservar por WhatsApp
              </Button>
              <Button as="link" href="/galeria/" variant="secondary">
                Ver galería
              </Button>
            </div>

            <p className="text-sm text-wine-900/70">
              ¿Buscas algo discreto? Quizá te interese la{" "}
              <Link href="/manicura-hombre-borriol/" className="text-wine-800 underline">
                manicura para hombres
              </Link>{" "}
              o un acabado natural.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
