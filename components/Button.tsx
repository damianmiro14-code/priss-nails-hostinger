import Link from "next/link";
import type { ReactNode } from "react";

type Props =
  | { as?: "button"; children: ReactNode; onClick?: () => void; className?: string; type?: "button" | "submit" }
  | { as: "link"; href: string; children: ReactNode; className?: string; prefetch?: boolean };

const base =
  "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-wine-600 focus-visible:ring-offset-2 focus-visible:ring-offset-blush-50";
const primary = "bg-wine-700 text-white hover:bg-wine-800 shadow-soft";
const secondary = "bg-white text-wine-800 hover:bg-blush-100 shadow-ring";

export function Button(props: Props & { variant?: "primary" | "secondary" }) {
  const variant = props.variant ?? "primary";
  const classes = `${base} ${variant === "primary" ? primary : secondary} ${props.className ?? ""}`;

  if (props.as === "link") {
    return (
      <Link href={props.href} prefetch={props.prefetch ?? true} className={classes}>
        {props.children}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} onClick={props.onClick} className={classes}>
      {props.children}
    </button>
  );
}
