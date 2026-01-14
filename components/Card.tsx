import type { ReactNode } from "react";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl2 bg-white/70 backdrop-blur border border-wine-900/10 shadow-soft ${className ?? ""}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="p-6 pb-0">
      <h3 className="text-base font-semibold text-wine-900">{title}</h3>
      {description ? <p className="mt-2 text-sm leading-6 text-wine-900/70">{description}</p> : null}
    </div>
  );
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="p-6">{children}</div>;
}
