import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { site } from "@/data/site";

export const metadata: Metadata = buildMetadata("/sobre/");

export default function SobrePage() {
  return (
    <>
      <PageHeader
        title="Sobre Pris's Nails"
        description="Un estudio de manicura en Borriol centrado en el detalle, la limpieza del acabado y una experiencia cómoda."
      />

      <Section
        eyebrow="Filosofía"
        title="Acabado cuidado, sin prisas"
        description="La idea es sencilla: que salgas con unas manos impecables y una sensación de servicio premium."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Detalle</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Nos fijamos en forma, cutícula y simetría para que el resultado se vea “limpio” y elegante.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Asesoramiento</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Si no sabes qué elegir, te orientamos según tu uña, tu rutina y el mantenimiento que te encaja.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Comodidad</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Reserva por WhatsApp y te confirmamos disponibilidad de forma rápida.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button as="link" href="/servicios/" variant="secondary">
            Ver servicios
          </Button>
          <Button as="link" href="/contacto/" variant="primary">
            Reservar
          </Button>
        </div>

        <p className="mt-6 text-sm text-wine-900/70">
          ¿Buscas inspiración? Visita la <Link href="/galeria/" className="underline text-wine-800">galería</Link> o el{" "}
          <Link href="/blog/" className="underline text-wine-800">blog</Link>.
        </p>
      </Section>
    </>
  );
}
