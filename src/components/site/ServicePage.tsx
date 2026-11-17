import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Cloud, Database, Server, ShieldCheck, Activity, LifeBuoy, Lightbulb, Layers, Settings } from "lucide-react";
import { useExtra } from "@/lib/content";
import { services, type ServiceId } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { PageHero } from "./PageHero";
import { CTASection } from "./CTASection";
import { Reveal, SectionTitle } from "./Primitives";

const serviceIcons = [Settings, Activity, LifeBuoy] as const;
const solutionIcons = [Cloud, Layers, Lightbulb] as const;

const icons = { cloud: Cloud, database: Database, server: Server, shield: ShieldCheck } as const;

export function ServicePage({ id }: { id: ServiceId }) {
  const t = useT();
  const service = services.find((s) => s.id === id)!;
  const copy = t.services[id];
  const x = useExtra();
  const cols = x.serviceColumns[id];
  const Icon = icons[service.icon];
  const others = services.filter((s) => s.id !== id);

  return (
    <>
      <PageHero eyebrow={copy.category} title={copy.title} description={copy.description}>
        <Link
          to="/contato"
          className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
        >
          {t.common.talkToConsultant}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
            aria-hidden="true"
          />
        </Link>
        <Link
          to="/solucoes"
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary active:border-primary hover:text-primary"
        >
          {t.common.seeAllSolutions}
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1.05fr_1fr]">
          <Reveal className="min-w-0">
            <h2 className="heading-section text-foreground">{copy.short}</h2>
            <p className="body-lead mt-5 text-muted-foreground">{copy.intro}</p>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                {t.servicePage.whatWeCover}
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {copy.topics.map((topic) => (
                  <li key={topic} className="flex min-w-0 items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="min-w-0">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/50">
        <div className="container-page">
          <Reveal className="max-w-3xl">
            <h2 className="heading-section text-foreground">{cols.subtitle}</h2>
          </Reveal>
          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
            {(
              [
                { key: "services", title: x.serviceColumns.servicesTitle, lead: cols.servicesLead, items: cols.services, round: true },
                { key: "solutions", title: x.serviceColumns.solutionsTitle, lead: cols.solutionsLead, items: cols.solutions, round: false },
              ] as const
            ).map((col) => (
              <div key={col.key} className="min-w-0">
                <Reveal>
                  <h3 className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-foreground">{col.title}</h3>
                  <p className="mt-2 font-semibold text-foreground">{col.lead}</p>
                </Reveal>
                <ul className="mt-6 grid gap-4">
                  {col.items.map((h, i) => {
                    const ItemIcon = (col.round ? serviceIcons : solutionIcons)[i % 3]!;
                    return (
                      <motion.li
                        key={h.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                        transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary sm:p-6"
                      >
                        <span
                          className={
                            col.round
                              ? "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                              : "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface-strong text-primary"
                          }
                        >
                          <ItemIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-lg font-bold text-foreground">{h.title}</span>
                          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{h.text}</span>
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionTitle eyebrow={t.servicePage.othersEyebrow} title={t.servicePage.othersTitle} />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => {
              const OtherIcon = icons[s.icon];
              const otherCopy = t.services[s.id];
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
                  <h3 className="mt-4 text-lg font-bold text-foreground">{otherCopy.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{otherCopy.short}</p>
                  <Link
                    to={s.to}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    {t.common.knowSolution}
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
