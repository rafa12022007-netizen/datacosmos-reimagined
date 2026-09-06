import { motion } from "motion/react";
import { ArrowRight, Cloud, Database, Server, Activity, ShieldCheck } from "lucide-react";
import { CONTACT_HREF } from "@/lib/site-data";

const float = (delay: number) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-[clamp(3rem,8vw,6rem)] pt-28 md:pt-36">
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
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary uppercase"
          >
            Cloud • Database • Infrastructure
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="heading-hero mt-6 text-foreground"
          >
            Transformamos sua infraestrutura tecnológica com soluções avançadas de{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              banco de dados
            </span>{" "}
            e infraestrutura cloud
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="body-lead mt-6 max-w-xl text-muted-foreground"
          >
            Conte com uma equipe de experts em Cloud e Banco de Dados para escalar, inovar e garantir a
            eficiência operacional do seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#solucoes"
              className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow"
            >
              Conheça nossas soluções
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={CONTACT_HREF}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Fale com um especialista
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
          aria-hidden="true"
        >
          <div className="relative rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7">
            <div className="gradient-brand absolute inset-x-6 -top-3 h-6 rounded-full opacity-20 blur-lg" />

            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface text-primary">
                  <Cloud className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">Cloud Infrastructure</p>
                  <p className="truncate text-xs text-muted-foreground">Multicloud • alta disponibilidade</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-primary">
                online
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { icon: Database, label: "Databases" },
                { icon: Server, label: "Servidores" },
                { icon: ShieldCheck, label: "Segurança" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-border bg-surface/60 p-3 text-center sm:p-4"
                >
                  <Icon className="mx-auto h-5 w-5 text-primary" />
                  <p className="mt-2 truncate text-[0.7rem] font-medium text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-background p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Data pipeline
                </p>
                <Activity className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-4 flex items-end gap-1.5">
                {[38, 62, 45, 78, 55, 90, 68, 84, 50, 72, 60, 95].map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ height: 6 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: "easeOut" }}
                    className="w-full rounded-full bg-gradient-to-t from-primary/25 to-primary"
                    style={{ minHeight: 6, height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-3 h-16 w-full" />
            </div>
          </div>

          <motion.div
            {...float(0)}
            className="absolute -left-3 top-24 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-soft sm:block"
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
              Ambientes críticos
            </p>
            <p className="mt-1 text-sm font-bold text-primary">Monitoramento contínuo</p>
          </motion.div>

          <motion.div
            {...float(1.5)}
            className="absolute -right-3 bottom-10 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-soft sm:block"
          >
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" />
              <p className="text-sm font-bold text-foreground">Database Services</p>
            </div>
            <p className="mt-1 text-[0.7rem] text-muted-foreground">Especialistas certificados</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
