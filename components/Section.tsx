import type { ReactNode } from "react";
import { Container } from "@/components/Container";

export function Section({
  eyebrow,
  title,
  description,
  children,
  id
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          {eyebrow ? <p className="text-xs font-semibold tracking-widest text-wine-700 uppercase">{eyebrow}</p> : null}
          <h2 className="mt-3 font-serif text-2xl sm:text-3xl text-wine-900">{title}</h2>
          {description ? <p className="mt-4 text-sm sm:text-base leading-7 text-wine-900/70">{description}</p> : null}
        </div>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
