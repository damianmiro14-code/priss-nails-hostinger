import Link from "next/link";
import { Container } from "@/components/Container";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-wine-900/10 bg-blush-50">
      <Container>
        <div className="py-10 grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg text-wine-900">{site.name}</p>
            <p className="mt-2 text-sm text-wine-900/70">
              Estudio de manicura en {site.city} ({site.province}). Atención con cita previa.
            </p>
          </div>

          <div className="text-sm">
            <p className="font-semibold text-wine-900">Enlaces</p>
            <ul className="mt-3 space-y-2 text-wine-900/70">
              <li>
                <Link href="/servicios/" className="hover:text-wine-900">Servicios</Link>
              </li>
              <li>
                <Link href="/galeria/" className="hover:text-wine-900">Galería</Link>
              </li>
              <li>
                <Link href="/contacto/" className="hover:text-wine-900">Contacto</Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-wine-900">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <p className="font-semibold text-wine-900">Legal</p>
            <ul className="mt-3 space-y-2 text-wine-900/70">
              <li>
                <Link href="/aviso-legal/" className="hover:text-wine-900">Aviso legal</Link>
              </li>
              <li>
                <Link href="/politica-privacidad/" className="hover:text-wine-900">Política de privacidad</Link>
              </li>
              <li>
                <Link href="/politica-cookies/" className="hover:text-wine-900">Política de cookies</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pb-10 text-xs text-wine-900/60">
          © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
        </div>
      </Container>
    </footer>
  );
}
