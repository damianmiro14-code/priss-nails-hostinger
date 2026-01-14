import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { services } from "@/data/services";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";
import Link from "next/link";

export const metadata: Metadata = buildMetadata("/servicios/");

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        title="Servicios de manicura en Borriol"
        description="Servicios pensados para un acabado limpio y elegante. Reserva por WhatsApp y te orientamos según tu estilo, tiempo y mantenimiento."
      />

      <Section
        eyebrow="Listado"
        title="Elige tu servicio"
        description="Cada servicio incluye asesoramiento para que el resultado encaje con tu rutina. Si buscas un diseño concreto, envíanos una referencia antes de la cita."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.slug}>
              <CardHeader title={s.title} description={s.short} />
              <CardContent>
                <ul className="space-y-2 text-sm text-wine-900/70">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-wine-700" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button as="link" href={s.ctaHref} variant="primary">
                    {s.ctaLabel}
                  </Button>
                  {s.slug === "nail-art" ? (
                    <Button as="link" href="/galeria/" variant="secondary">
                      Ver inspiración
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Cómo trabajamos"
        title="Higiene, tiempos y mantenimiento"
        description="Nos centramos en la preparación, el detalle y un acabado consistente. Te indicamos cuándo conviene mantenimiento y qué hábitos ayudan a prolongar el resultado."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Higiene y cuidado</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Trabajamos con prácticas de higiene y preparación para proteger la uña y la cutícula.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Asesoramiento</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Te orientamos entre acabado natural, semipermanente o refuerzo según tu uña y tu día a día.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h3 className="font-semibold text-wine-900">Mantenimiento</h3>
              <p className="mt-2 text-sm leading-7 text-wine-900/70">
                Cuando notes crecimiento, pérdida de brillo o levantamientos, es momento de revisar.
              </p>
            </CardContent>
          </Card>
        </div>

        <p className="mt-8 text-sm text-wine-900/70">
          ¿Quieres un diseño concreto? Visita <Link href="/nail-art-borriol/" className="text-wine-800 underline">Nail Art en Borriol</Link> o mira la{" "}
          <Link href="/galeria/" className="text-wine-800 underline">galería</Link>.
        </p>
      </Section>

      <Section
        eyebrow="Reserva"
        title="Cuéntanos tu idea por WhatsApp"
        description="Dinos el servicio, tu horario preferido y (si procede) una referencia de diseño. Te confirmamos disponibilidad."
      >
        <Button as="link" href="/contacto/" variant="primary">
          Ir a contacto
        </Button>
      </Section>
    </>
  );
}
