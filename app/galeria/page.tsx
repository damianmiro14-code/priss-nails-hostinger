import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";

export const metadata: Metadata = buildMetadata("/galeria/");

const images = Array.from({ length: 6 }).map((_, i) => ({
  src: `/images/gallery-${i + 1}.jpg`,
  alt: `Diseño de uñas ${i + 1} en Pris's Nails`
}));

export default function GaleriaPage() {
  return (
    <>
      <PageHeader
        title="Galería"
        description="Inspiración de manicura y nail art en Borriol. Sustituye estas imágenes placeholder por tus fotos reales para aumentar confianza."
      />

      <Container>
        <div className="pb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-xl2 border border-wine-900/10 bg-white/60 shadow-soft">
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
