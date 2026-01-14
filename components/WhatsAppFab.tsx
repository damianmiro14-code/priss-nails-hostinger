import Link from "next/link";
import { site } from "@/data/site";

export function WhatsAppFab() {
  const href = `https://wa.me/${site.whatsapp.numberE164Digits}?text=${encodeURIComponent(site.whatsapp.defaultMessage)}`;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-wine-900/10 px-4 py-3 text-sm font-medium text-wine-900 shadow-soft hover:bg-blush-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-wine-600 focus-visible:ring-offset-2 focus-visible:ring-offset-blush-50"
      aria-label="Reservar por WhatsApp"
    >
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blush-100 text-wine-800">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.5 11.9c0 4.6-3.8 8.3-8.4 8.3-1.4 0-2.7-.3-3.9-.9L3.5 20.5l1.2-4.4c-.7-1.2-1.1-2.6-1.1-4.2C3.6 7.3 7.4 3.6 12 3.6c4.6 0 8.5 3.7 8.5 8.3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.1 8.8c-.2-.4-.4-.4-.6-.4h-.6c-.2 0-.4.1-.5.3-.2.2-.7.7-.7 1.8 0 1.1.7 2.1.8 2.2.1.1 1.4 2.1 3.5 2.9 1.7.7 2.1.6 2.4.5.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1-.1-.1-.2-.2-.5-.3l-1.1-.5c-.3-.1-.5-.2-.7.2-.2.4-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.2-.8-.7-1.3-1.6-1.4-1.8-.1-.2 0-.3.1-.4l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5l-.5-1.2Z"
            fill="currentColor"
            opacity="0.85"
          />
        </svg>
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
      <span className="sm:hidden">Cita</span>
    </Link>
  );
}
