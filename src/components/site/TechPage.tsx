import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useExtra, type Extra } from "@/lib/content";
import { CONTACT_HREF } from "@/lib/site-data";
import { PageHero } from "./PageHero";
import { CTASection } from "./CTASection";
import { Reveal } from "./Primitives";

export function TechPage({ id }: { id: keyof Extra["tech"] }) {
  const t = useT();
  const page = useExtra().tech[id];

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.intro[0]}>
        <Link
          to="/contato"
          className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
        >
          {t.common.talkToConsultant}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </PageHero>

      {page.intro.length > 1 ? (
        <section className="section-y pb-0">
          <Reveal className="container-page max-w-4xl">
            {page.intro.slice(1).map((p) => (
              <p key={p} className="body-lead mt-4 text-muted-foreground first:mt-0">{p}</p>
            ))}
          </Reveal>
        </section>
      ) : null}

      {page.sections.map((section, si) => {
        const isList = section.items.every((i) => !i.title);
        return (
          <section key={section.title} className={si % 2 === 1 ? "section-y bg-surface/50" : "section-y"}>
            <div className="container-page">
              <Reveal className="max-w-3xl">
                <h2 className="heading-section text-foreground">{section.title}</h2>
              </Reveal>
              {isList && section.items.length === 1 ? (
                <Reveal delay={0.1} className="mt-5 max-w-4xl">
                  <p className="body-lead text-muted-foreground">{section.items[0]!.text}</p>
                </Reveal>
              ) : isList ? (
                <ul className="mt-[clamp(1.5rem,3vw,2.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, i) => (
                    <motion.li
                      key={item.text}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className="flex min-w-0 items-start gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft transition-colors duration-300 hover:border-primary"
                    >
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0 text-sm font-medium text-foreground">{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="mt-[clamp(1.5rem,3vw,2.5rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
                    >
                      <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {page.contactTitle ? (
        <section className="section-y pt-0">
          <Reveal className="container-page">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-foreground">{page.contactTitle}</h2>
              <p className="mt-3 text-muted-foreground">{page.contactText}</p>
              <a href={CONTACT_HREF} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                comercial@datacosmos.com.br
              </a>
            </div>
          </Reveal>
        </section>
      ) : null}

      <CTASection />
    </>
  );
}
