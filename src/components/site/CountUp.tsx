import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Anima automaticamente a parte numérica de um texto ("+ de 16 mil" -> conta até 16).
 * Não depende de nenhuma interação: dispara ao entrar na tela.
 */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => value);

  const match = value.match(/\d[\d.,]*/);
  const raw = match?.[0] ?? null;
  const target = raw ? Number(raw.replace(/[.,]/g, "")) : null;

  useEffect(() => {
    if (target === null || raw === null || reduced) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    setDisplay(value.replace(raw, "0"));

    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = Math.round(target * eased);
        setDisplay(value.replace(raw, current.toLocaleString("pt-BR")));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, raw, target, duration, reduced]);

  return <span ref={ref}>{display}</span>;
}
