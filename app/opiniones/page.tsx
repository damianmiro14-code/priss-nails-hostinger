import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { site } from "@/data/site";

export const metadata: Metadata = buildMetadata("/opiniones/");

export default function OpinionesPage() {
  return (
    <>
      <PageHeader
        title="Opiniones"
        description="Página preparada para mostrar reseñas reales. No inventamos testimonios: integraremos solo contenido verificado."
      />

      <Section
        eyebrow="Transparencia"
        title="Reseñas reales, cuando las tengas"
        description="Para SEO local y confianza, las reseñas verificadas son un activo. Esta sección está lista para añadirlas sin comprometer rendimiento."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Opción 1: Enlace a Google</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Añadimos un botón a tu perfil de Google Business Profile y, si lo deseas, un resumen (sin copiar reseñas) con métricas reales.
              </p>
              <p className="mt-3 text-xs text-wine-900/60">
                Nota: falta configurar el enlace en <code>data/site.ts</code> (googleMapsUrl).
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Opción 2: Widget embebido (click-to-load)</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Para mantener cookies al mínimo, podemos cargar el widget solo cuando el usuario haga clic (rendimiento + compliance).
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as="link" href="/contacto/" variant="primary">
            Reservar por WhatsApp
          </Button>
          <Button as="link" href="/faq/" variant="secondary">
            Ver preguntas frecuentes
          </Button>
        </div>

        <p className="mt-6 text-sm text-wine-900/70">
          ¿Vienes desde fuera? Mira <Link href="/zonas/" className="text-wine-800 underline">zonas cercanas</Link>.
        </p>
      </Section>
    </>
  );
}
