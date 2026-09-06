import { ArrowRight } from "lucide-react";
import { CONTACT_HREF } from "@/lib/site-data";
import { Reveal } from "./Primitives";

export function CTASection() {
  return (
    <section id="contato" className="section-y scroll-mt-24">
      <div className="container-page">
        <Reveal className="max-w-none">
          <div className="gradient-brand relative overflow-hidden rounded-[clamp(1.5rem,3vw,2.5rem)] px-[clamp(1.5rem,5vw,4rem)] py-[clamp(2.5rem,6vw,4.5rem)]">
            <div
              aria-hidden="true"
              className="grid-tech pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <h2 className="heading-section text-primary-foreground">
                Sua infraestrutura está preparada para o próximo nível?
              </h2>
              <p className="body-lead mt-4 text-primary-foreground/85">
                Converse com nossos especialistas e descubra a melhor solução de Cloud e Banco de Dados para
                sua empresa.
              </p>
              <a
                href={CONTACT_HREF}
                className="group mt-9 inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-background px-8 text-base font-semibold text-primary shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
              >
                Fale com um especialista
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
