import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Cloud, Database, Server, ShieldCheck } from "lucide-react";
import { cloudProviders } from "@/lib/site-data";
import { useT } from "@/lib/i18n";

const float = (delay: number) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

const pillars = [
  { icon: Cloud, key: "cloud", href: "#solucao-cloud-services" },
  { icon: Database, key: "database", href: "#solucao-database-services" },
  { icon: Server, key: "infrastructure", href: "#solucao-projetos-de-ti" },
  { icon: ShieldCheck, key: "security", href: "#solucao-licenciamento" },
] as const;


export function Hero() {
  const t = useT();

  return (
    <section className="relative overflow-hidden pb-[clamp(2rem,5vw,3.5rem)] pt-28 md:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-tech absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_60%_20%,black,transparent)]" />
        <div className="absolute -left-32 top-0 h-[26rem] w-[26rem] rounded-full bg-surface blur-3xl" />
        <div className="absolute -right-20 top-24 h-[30rem] w-[30rem] rounded-full bg-surface-strong opacity-70 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary"
          >
            {t.hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="heading-hero mt-6 text-foreground"
          >
            {t.hero.titleStart}{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>{" "}
            {t.hero.titleEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="body-lead mt-6 max-w-xl text-muted-foreground"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              to="/solucoes"
              className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
            >
              {t.common.knowOurSolutions}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/contato"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary active:border-primary hover:text-primary"
            >
              {t.common.talkToSpecialist}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="relative rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
            <div aria-hidden="true" className="gradient-brand absolute inset-x-6 -top-3 h-6 rounded-full opacity-20 blur-lg" />

            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
              {t.hero.specialistsIn}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
             {pillars.map(({ icon: Icon, key, href }) => (
            <a
             key={key}
             href={href}
             className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface/60 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-surface active:translate-y-0 sm:p-4">
             <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
             <Icon className="h-5 w-5" aria-hidden="true" />
             </span>
              <p className="min-w-0 truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
               {t.hero.pillars[key]}
              </p>
            </a>
             ))}
          </div>


            <div className="mt-5 rounded-2xl border border-border bg-background p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.hero.workWith}
              </p>
              <ul className="mt-4 grid grid-cols-2 items-center gap-4">
                {cloudProviders.map((p) => (
                  <li key={p.name} className="flex h-10 items-center justify-center">
                    <img
                      src={p.logo}
                      alt={t.common.logoOf(p.name)}
                      className="max-h-8 w-auto max-w-[80%] object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <motion.div
            {...float(0)}
            aria-hidden="true"
            className="absolute bottom-8 left-0 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-soft xl:block xl:-left-20"
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
              {t.hero.floatingOne.label}
            </p>
            <p className="mt-1 text-sm font-bold text-primary">{t.hero.floatingOne.value}</p>
          </motion.div>

          <motion.div
            {...float(1.5)}
            aria-hidden="true"
            className="absolute -bottom-8 right-0 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-soft xl:block xl:-right-10"
          >
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" />
              <p className="text-sm font-bold text-foreground">{t.hero.floatingTwo.title}</p>
            </div>
            <p className="mt-1 text-[0.7rem] text-muted-foreground">{t.hero.floatingTwo.subtitle}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
