import { MessageCircle } from "lucide-react";
import Image from "next/image";
import {
  INSTAGRAM_URL,
  LOGO_PATH,
  STORE_NAME,
  STORE_TAGLINE,
} from "@/lib/types";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <Image
          src={LOGO_PATH}
          alt={STORE_NAME}
          width={64}
          height={64}
          className="size-16 rounded-full object-cover ring-1 ring-[var(--leaf)]"
        />
        <div>
          <p className="font-display text-xl tracking-[0.16em] text-[var(--ink)] uppercase">
            {STORE_NAME}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">{STORE_TAGLINE}</p>
        </div>
        <p className="max-w-sm text-sm text-[var(--muted-ink)]">
          Artesanato xamânico — tepis, kuripes, cachimbos e filtros dos sonhos.
          Atendimento pelo WhatsApp e Instagram.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white transition hover:bg-[var(--whatsapp-hover)]"
            aria-label="WhatsApp"
          >
            <MessageCircle className="size-4" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--panel)] text-[var(--ink)] transition hover:border-[var(--leaf-bright)] hover:text-[var(--leaf-bright)]"
            aria-label="Instagram"
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>
        <p className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} {STORE_NAME}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
