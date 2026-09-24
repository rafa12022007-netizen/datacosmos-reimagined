import { useRef, useState } from "react";
import { partners } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { SectionTitle } from "./Primitives";

function PartnerCard({ name, logo, ariaHidden }: { name: string; logo: string; ariaHidden?: boolean }) {
  const t = useT();
  return (
    <li
      aria-hidden={ariaHidden || undefined}
      className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-primary hover:shadow-card active:-translate-y-1 active:border-primary sm:h-24 sm:w-48"
    >
      <img
        src={logo}
        alt={ariaHidden ? "" : t.common.logoOf(name)}
        loading="lazy"
        className="max-h-10 w-auto max-w-[80%] object-contain sm:max-h-12"
      />
    </li>
  );
}

export function Partners({ showTitle = true }: { showTitle?: boolean }) {
  const t = useT();
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const animate = !reduced;

  return (
    <section className="section-y bg-surface/50">
      <div className="container-page">
        {showTitle ? (
          <SectionTitle eyebrow={t.partners.eyebrow} align="center" title={t.partners.title} />
        ) : null}
      </div>

      <div
        className="relative mt-[clamp(2rem,4vw,3rem)] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          role="group"
          aria-label={t.partners.carouselLabel}
          className="w-full overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            className={animate ? "marquee-track flex w-max" : "flex w-max"}
            style={animate ? { animationPlayState: paused ? "paused" : "running" } : undefined}
          >
            <ul className="flex shrink-0 items-center gap-4 px-2 sm:gap-5">
              {partners.map((p) => (
                <PartnerCard key={p.name} name={p.name} logo={p.logo} />
              ))}
            </ul>
            {/* Cópia visual apenas para o loop contínuo — escondida de leitores de tela. */}
            <ul aria-hidden="true" className="flex shrink-0 items-center gap-4 px-2 sm:gap-5">
              {partners.map((p) => (
                <PartnerCard key={`dup-${p.name}`} name={p.name} logo={p.logo} ariaHidden />
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="container-page mt-5 text-center text-xs text-muted-foreground">{t.partners.hint}</p>
    </section>
  );
}
