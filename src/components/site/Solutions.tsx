import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Cloud, Database, Server, ShieldCheck } from "lucide-react";
import { services } from "@/lib/site-data";
import { SectionTitle } from "./Primitives";

const icons = { cloud: Cloud, database: Database, server: Server, shield: ShieldCheck } as const;

export function Solutions() {
  return (
    <section id="solucoes" className="section-y relative">
      <div className="container-page">
        <SectionTitle
          eyebrow="Nossas soluções"
          title="Tecnologia de ponta a ponta para a sua operação"
          description="Cloud, banco de dados, projetos de infraestrutura e licenciamento — conduzidos por uma equipe de especialistas."
        />

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <motion.article
                id={s.id}
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="group flex h-full flex-col scroll-mt-28 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-active:bg-primary group-active:text-primary-foreground">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  {s.category}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                <Link
                  to={s.to}
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary"
                  aria-label={`Conheça a solução ${s.title}`}
                >
                  Conheça a solução
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
