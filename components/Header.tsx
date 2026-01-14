import Link from "next/link";
import { Container } from "@/components/Container";
import { nav } from "@/data/nav";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-wine-900/10 bg-blush-50/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-serif text-lg tracking-tight text-wine-900">{site.name}</span>
            <span className="hidden sm:inline text-xs tracking-widest uppercase text-wine-700/80">manicura</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-wine-900/80 hover:text-wine-900 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Link
              href="/contacto/"
              className="inline-flex items-center rounded-xl bg-wine-700 px-4 py-2 text-sm font-medium text-white hover:bg-wine-800 transition shadow-soft"
            >
              Reservar
            </Link>
          </div>

          <details className="md:hidden relative">
            <summary className="list-none inline-flex items-center justify-center rounded-xl border border-wine-900/10 bg-white/70 px-3 py-2 text-sm text-wine-900/80 shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-wine-600">
              Menú
            </summary>
            <div className="absolute right-0 mt-2 w-[min(18rem,calc(100vw-2.5rem))] rounded-xl2 border border-wine-900/10 bg-white/90 shadow-soft backdrop-blur p-2">
              <nav aria-label="Navegación móvil" className="grid gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-sm text-wine-900/80 hover:bg-blush-100 hover:text-wine-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-wine-600"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contacto/"
                  className="mt-1 inline-flex items-center justify-center rounded-xl bg-wine-700 px-3 py-3 text-sm font-medium text-white hover:bg-wine-800 transition shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-wine-600"
                >
                  Reservar
                </Link>
              </nav>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
