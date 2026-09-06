import { partners } from "@/lib/site-data";
import { SectionTitle } from "./Primitives";

export function PartnerCarousel() {
  const loop = [...partners, ...partners];

  return (
    <section id="parceiros" className="section-y scroll-mt-24 overflow-hidden bg-surface/50">
      <div className="container-page">
        <SectionTitle
          eyebrow="Parceiros"
          align="center"
          title="Parceria com as melhores empresas de tecnologia do mundo"
        />
      </div>

      <div className="group relative mt-[clamp(2rem,4vw,3rem)] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-[partner-marquee_38s_linear_infinite] items-center gap-4 group-hover:[animation-play-state:paused] sm:gap-6">
          {loop.map((p, i) => (
            <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length}>
              <div className="flex h-24 w-40 items-center justify-center rounded-2xl border border-border bg-card p-4 opacity-60 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:opacity-100 sm:h-28 sm:w-48">
                <img
                  src={p.logo}
                  alt={`Logo ${p.name}`}
                  loading="lazy"
                  width={151}
                  height={143}
                  className="h-12 w-auto max-w-full object-contain sm:h-14"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes partner-marquee {
          from { transform: translate3d(0,0,0); }
          to { transform: translate3d(-50%,0,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[partner-marquee_38s_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </section>
  );
}
