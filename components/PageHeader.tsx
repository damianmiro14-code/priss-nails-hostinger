import { Container } from "@/components/Container";

export function PageHeader({
  title,
  description
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <h1 className="font-serif text-3xl sm:text-4xl text-wine-900">{title}</h1>
        {description ? <p className="mt-4 max-w-2xl text-sm sm:text-base leading-7 text-wine-900/70">{description}</p> : null}
      </Container>
    </section>
  );
}
