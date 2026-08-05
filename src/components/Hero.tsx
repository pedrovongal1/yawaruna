import Image from "next/image";
import { LOGO_PATH, STORE_NAME, STORE_TAGLINE } from "@/lib/types";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden"
      aria-label="Destaque Yawaruna"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url(/products/kur-004.jpg)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(13,20,16,0.92)_0%,rgba(21,32,25,0.85)_45%,rgba(13,20,16,0.95)_100%)]" />
      <div className="animate-soft-glow absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(111,155,114,0.22),transparent_40%)]" />

      <div className="relative mx-auto flex min-h-[58vh] max-w-6xl flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[52vh] sm:px-6 sm:py-16">
        <Image
          src={LOGO_PATH}
          alt={STORE_NAME}
          width={140}
          height={140}
          className="animate-fade-up mb-5 size-28 rounded-full object-cover shadow-[0_0_40px_rgba(58,95,65,0.45)] ring-2 ring-[var(--leaf)] sm:size-36"
          priority
        />
        <p className="animate-fade-up animation-delay-100 mb-2 text-xs font-medium tracking-[0.32em] text-[var(--leaf-bright)] uppercase">
          {STORE_TAGLINE}
        </p>
        <h1 className="font-display animate-fade-up animation-delay-200 text-4xl tracking-[0.12em] text-[var(--ink)] uppercase sm:text-5xl md:text-6xl">
          {STORE_NAME}
        </h1>
        <p className="animate-fade-up animation-delay-300 mt-4 max-w-md text-base text-[var(--muted-ink)] sm:text-lg">
          Tepis, kuripes e artesanato xamânico — feitos à mão, com intenção e
          presença.
        </p>
        <a
          href="#vitrine"
          className="animate-fade-up animation-delay-300 mt-8 inline-flex w-fit items-center rounded-full bg-[var(--leaf)] px-6 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-[var(--leaf-bright)] active:scale-[0.98]"
        >
          Ver instrumentos
        </a>
      </div>
    </section>
  );
}
