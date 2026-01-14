import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";
import { Card, CardContent } from "@/components/Card";
import { faq } from "@/data/faq";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata("/faq/");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faq as any)} />
      <PageHeader
        title="Preguntas frecuentes"
        description="Respuestas claras sobre reservas, servicios, duración, retirada y cuidados. Si tienes otra duda, escríbenos por WhatsApp."
      />

      <Container>
        <div className="pb-16 grid gap-4">
          {faq.map((item) => (
            <Card key={item.question}>
              <CardContent>
                <h2 className="text-base font-semibold text-wine-900">{item.question}</h2>
                <p className="mt-3 text-sm leading-7 text-wine-900/70">{item.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}
