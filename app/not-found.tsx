import Link from "next/link";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <Container>
      <div className="py-20">
        <h1 className="font-serif text-3xl text-wine-900">Página no encontrada</h1>
        <p className="mt-4 text-sm leading-7 text-wine-900/70">
          La URL no existe o ha cambiado. Puedes volver a inicio o reservar por WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button as="link" href="/" variant="secondary">
            Volver a inicio
          </Button>
          <Link href="/contacto/" className="text-sm text-wine-800 underline self-center">
            Ir a contacto
          </Link>
        </div>
      </div>
    </Container>
  );
}
