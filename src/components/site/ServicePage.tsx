import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Cloud, Database, Server, ShieldCheck } from "lucide-react";
import { services, type ServiceIcon } from "@/lib/site-data";
import { PageHero } from "./PageHero";
import { CTASection } from "./CTASection";
import { Reveal, SectionTitle } from "./Primitives";

const icons = { cloud: Cloud, database: Database, server: Server, shield: ShieldCheck } as const;

export function ServicePage({
  id,
  intro,
  highlights,
}: {
  id: string;
  intro: string;
  highlights: { title: string; text: string }[];
}) {
  const service = services.find((s) => s.id === id)!;
  const Icon = icons[service.icon as ServiceIcon];
  const others = services.filter((s) => s.id !== id);

  return (
    <>
      <PageHero eyebrow={service.category} title={service.title} description={service.description}>
        <Link
          to="/contato"
          className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow"
        >
          Falar com consultor
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <Link
          to="/solucoes"
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary active:border-primary hover:text-primary"
        >
          Ver todas as soluções
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="min-w-0">
            <h2 className="heading-section text-foreground">{service.short}</h2>
            <p className="body-lead mt-5 text-muted-foreground">{intro}</p>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                O que atendemos
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.topics.map((t) => (
                  <li key={t} className="flex min-w-0 items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="min-w-0">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/50">
        <div className="container-page">
          <SectionTitle eyebrow="Como trabalhamos" title="O que você recebe com a Datacosmos" />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
              >
                <h3 className="text-lg font-bold text-foreground">{h.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionTitle eyebrow="Outras soluções" title="Conheça também" />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => {
              const OtherIcon = icons[s.icon as ServiceIcon];
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                  className="group min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-active:bg-primary group-active:text-primary-foreground">
                    <OtherIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <Link
                    to={s.to}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Conheça a solução
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
