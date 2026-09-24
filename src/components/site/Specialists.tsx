import { motion } from "motion/react";
import { Cloud, Database, Layers, ServerCog, Users } from "lucide-react";
import { useT } from "@/lib/i18n";
import { Eyebrow, Reveal } from "./Primitives";

const items = [
  { key: "team", icon: Users },
  { key: "critical", icon: ServerCog },
  { key: "cloud", icon: Cloud },
  { key: "database", icon: Database },
  { key: "projects", icon: Layers },
] as const;

export function Specialists() {
  const t = useT();

  return (
    <section id="quem-somos" className="section-y scroll-mt-24">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <Eyebrow>{t.specialists.eyebrow}</Eyebrow>
          <h2 className="heading-section mt-4 text-foreground">{t.specialists.title}</h2>
          <p className="body-lead mt-4 text-muted-foreground">{t.specialists.description}</p>
        </Reveal>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const copy = t.specialists.items[item.key];
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-active:bg-primary group-active:text-primary-foreground">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">{copy.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{copy.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
