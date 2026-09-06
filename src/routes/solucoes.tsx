import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Check, Cloud, Database, Server, ShieldCheck } from "lucide-react";
import { services, type ServiceIcon } from "@/lib/site-data";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
import { CTASection } from "@/components/site/CTASection";

const icons = { cloud: Cloud, database: Database, server: Server, shield: ShieldCheck } as const;

const title = "Soluções | Cloud, Banco de Dados e Infraestrutura | Datacosmos";
const description =
  "Conheça as soluções da Datacosmos: Cloud Services, Database Services, Projetos de TI e licenciamento de software Oracle e Microsoft.";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolucoesPage,
});

function SolucoesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nossas soluções"
        title="Conheça nossas soluções"
        description="Cloud, banco de dados, projetos de infraestrutura e licenciamento — conduzidos por uma equipe de especialistas em ambientes corporativos críticos."
      />

      <section className="section-y">
        <div className="container-page flex flex-col gap-[clamp(2.5rem,6vw,4.5rem)]">
          {services.map((s, i) => {
            const Icon = icons[s.icon as ServiceIcon];
            const reversed = i % 2 === 1;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid items-center gap-[clamp(1.5rem,4vw,3rem)] lg:grid-cols-2"
              >
                <div className={reversed ? "min-w-0 lg:order-2" : "min-w-0"}>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    {s.category}
                  </p>
                  <h2 className="heading-section mt-3 text-foreground">{s.title}</h2>
                  <p className="body-lead mt-4 text-muted-foreground">{s.description}</p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      to={s.to}
                      className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow"
                    >
                      Conheça a solução
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contato"
                      className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
                    >
                      Falar com consultor
                    </Link>
                  </div>
                </div>

                <div className={reversed ? "min-w-0 lg:order-1" : "min-w-0"}>
                  <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                    <div aria-hidden="true" className="grid-tech pointer-events-none absolute inset-0 opacity-50" />
                    <div className="relative">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {s.topics.map((t) => (
                          <li key={t} className="flex min-w-0 items-start gap-2 text-sm font-medium text-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            <span className="min-w-0">{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <Partners />
      <CTASection />
    </>
  );
}
