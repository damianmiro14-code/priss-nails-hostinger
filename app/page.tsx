import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { Section } from "@/components/Section";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { Card, CardContent, CardHeader } from "@/components/Card";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/priss-nails-manicura-borriol-hero.webp"
            alt="Manicura semipermanente en Borriol (Castellón) — Pris&apos;s Nails"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blush-50/85 via-blush-50/55 to-transparent" />
        </div>

        <Container>
          <div className="relative py-16 sm:py-24">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-wine-700">Borriol Â· CastellÃ³n</p>
              <h1 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight text-wine-900">
                {site.tagline}
              </h1>
              <p className="mt-6 text-sm sm:text-base leading-7 text-wine-900/70">
                En <strong>{site.name}</strong> cuidamos cada detalle: manicura clÃ¡sica, semipermanente, nail art a medida y
                manicura para hombres. Reserva de forma rÃ¡pida por WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button as="link" href="/contacto/" variant="primary">
                  Reservar por WhatsApp
                </Button>
                <Button as="link" href="/servicios/" variant="secondary">
                  Ver servicios
                </Button>
              </div>

              <p className="mt-6 text-xs text-wine-900/60">
                Nota: las fotos del sitio son placeholders hasta que sustituyas los archivos en <code>public/images</code>.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section
        eyebrow="Servicios"
        title="Manicura pensada para tu estilo"
        description="Elige un acabado natural, semipermanente o un diseÃ±o personalizado. Si tienes dudas, cuÃ©ntanos tu idea y te recomendamos la opciÃ³n ideal."
      >
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                <div className="mt-5">
                  <Button as="link" href={s.ctaHref} variant="secondary">
                    {s.ctaLabel}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Especialidades"
        title="Nail Art y manicura para hombres"
        description="Dos servicios con mucha demanda en Borriol: diseÃ±os a medida (del minimal al elaborado) y cuidado de manos masculino con acabado discreto."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[220px]">
                <Image
                  src="/images/gallery-1.jpg"
                  alt="Manicura semipermanente en Borriol (Castellón) — Pris&apos;s Nails"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-wine-900">Nail Art en Borriol</h3>
                <p className="mt-3 text-sm leading-7 text-wine-900/70">
                  DiseÃ±os personalizados segÃºn tu estilo, temporada u ocasiÃ³n. EnvÃ­anos una referencia por WhatsApp para
                  preparar tu cita con el tiempo adecuado.
                </p>
                <div className="mt-5">
                  <Button as="link" href="/nail-art-borriol/" variant="primary">
                    Ver Nail Art
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[220px]">
                <Image
                  src="/images/gallery-2.jpg"
                  alt="Manicura semipermanente en Borriol (Castellón) — Pris&apos;s Nails"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-wine-900">Manicura para hombres</h3>
                <p className="mt-3 text-sm leading-7 text-wine-900/70">
                  Cuidado y acabado discreto: manos limpias, cutÃ­cula trabajada e hidrataciÃ³n. Podemos dejar acabado natural o mate.
                </p>
                <div className="mt-5">
                  <Button as="link" href="/manicura-hombre-borriol/" variant="primary">
                    Ver servicio
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="GalerÃ­a"
        title="InspÃ­rate antes de reservar"
        description="Una selecciÃ³n de acabados y estilos. Sustituye las imÃ¡genes placeholder por tus fotos reales para maximizar confianza y conversiÃ³n."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Link
              key={i}
              href="/galeria/"
              className="group relative aspect-[4/3] overflow-hidden rounded-xl2 border border-wine-900/10 bg-white/60 shadow-soft"
            >
              <Image
                src={`/images/gallery-${i + 1}.jpg`}
                alt={`DiseÃ±o de uÃ±as ${i + 1}`}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Button as="link" href="/galeria/" variant="secondary">
            Ver galerÃ­a completa
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="Opiniones"
        title="Lo que dicen nuestras clientas y clientes"
        description="No inventamos reseÃ±as. Esta secciÃ³n estÃ¡ preparada para integrar reseÃ±as reales (por ejemplo, desde Google Business Profile) cuando las tengas."
      >
        <Card>
          <CardContent>
            <p className="text-sm leading-7 text-wine-900/70">
              Cuando quieras, podemos:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-wine-900/70">
              <li>â€¢ Incrustar un widget con reseÃ±as reales.</li>
              <li>â€¢ AÃ±adir enlaces directos a tu perfil de Google.</li>
              <li>â€¢ Mostrar 3â€“6 testimonios verificados (solo con texto que nos facilites).</li>
            </ul>
            <div className="mt-6">
              <Button as="link" href="/opiniones/" variant="secondary">
                Ver secciÃ³n de opiniones
              </Button>
            </div>
          </CardContent>
        </Card>
      </Section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="rounded-xl2 border border-wine-900/10 bg-white/70 shadow-soft p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-wine-700">Reserva rÃ¡pida</p>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl text-wine-900">
                  Â¿Lista/o para tu prÃ³xima manicura?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-7 text-wine-900/70">
                  EscrÃ­benos por WhatsApp y dinos quÃ© servicio quieres. Si tienes una idea de nail art, adjunta una referencia.
                </p>
              </div>
              <div className="flex gap-3">
                <Button as="link" href="/contacto/" variant="primary">
                  Ir a contacto
                </Button>
                <Button as="link" href="/zonas/" variant="secondary">
                  Zonas cercanas
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}



