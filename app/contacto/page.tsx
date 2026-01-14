import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { site } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata("/contacto/");

export default function ContactoPage() {
  const waHref = `https://wa.me/${site.whatsapp.numberE164Digits}?text=${encodeURIComponent(site.whatsapp.defaultMessage)}`;

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <PageHeader
        title="Contacto y reservas"
        description="Reserva por WhatsApp. Dinos el servicio, tu franja horaria preferida y (si quieres nail art) una referencia."
      />

      <Container>
        <div className="pb-16 grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[260px]">
                <Image
                  src="/images/contact-pris.jpg"
                  alt="Retrato de la persona responsable del estudio"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <CardContent>
                <p className="text-xs font-semibold tracking-widest uppercase text-wine-700">WhatsApp primero</p>
                <h2 className="mt-3 font-serif text-2xl text-wine-900">Reserva rápida</h2>
                <p className="mt-3 text-sm leading-7 text-wine-900/70">
                  Es la forma más ágil: te confirmamos disponibilidad y, si hace falta, te pedimos una referencia para el diseño.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button as="link" href="/contacto/" variant="primary">
                    Estás aquí
                  </Button>
                  <Button as="link" href={waHref} variant="secondary">
                    Abrir WhatsApp
                  </Button>
                </div>

                <dl className="mt-6 space-y-3 text-sm text-wine-900/70">
                  <div>
                    <dt className="font-medium text-wine-900">Teléfono / WhatsApp</dt>
                    <dd>
                      <Link href={waHref} target="_blank" rel="noopener noreferrer" className="underline text-wine-800">
                        {site.whatsapp.display}
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-wine-900">Email</dt>
                    <dd>
                      {site.contact.email.includes("pendiente") ? (
                        <span className="text-wine-900/60">Pendiente de configurar</span>
                      ) : (
                        <Link href={`mailto:${site.contact.email}`} className="underline text-wine-800">
                          {site.contact.email}
                        </Link>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-wine-900">Ubicación</dt>
                    <dd>
                      Borriol ({site.province}){" "}
                      {site.contact.streetAddress ? `· ${site.contact.streetAddress}` : ""}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 text-xs text-wine-900/60">
                  Sustituye <code>public/images/contact-pris.jpg</code> por el retrato real que nos has compartido.
                </p>
              </CardContent>
            </div>
          </Card>

          <div className="grid gap-6">
            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">Qué enviar por WhatsApp</h3>
                <ul className="mt-3 space-y-2 text-sm text-wine-900/70">
                  <li>• Servicio (clásica, semipermanente, nail art, hombres, retirada…).</li>
                  <li>• Tu franja horaria preferida.</li>
                  <li>• Si quieres nail art: una foto o idea de referencia.</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">Cómo llegar</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Para mantener cookies al mínimo, enlazamos a Google Maps en lugar de incrustarlo automáticamente.
                </p>
                <div className="mt-4">
                  {site.contact.googleMapsUrl ? (
                    <Button as="link" href={site.contact.googleMapsUrl} variant="secondary">
                      Abrir Google Maps
                    </Button>
                  ) : (
                    <p className="text-xs text-wine-900/60">
                      Pendiente de configurar el enlace en <code>data/site.ts</code>.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <h3 className="font-semibold text-wine-900">¿Vienes de fuera?</h3>
                <p className="mt-2 text-sm leading-7 text-wine-900/70">
                  Consulta <Link href="/zonas/" className="underline text-wine-800">zonas cercanas</Link> para planificar tu cita.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </>
  );
}
