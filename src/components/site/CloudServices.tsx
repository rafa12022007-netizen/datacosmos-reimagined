import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cloudProviders } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { Eyebrow, Reveal } from "./Primitives";

export function CloudServices() {
  const t = useT();

  return (
    <section id="cloud-services" className="section-y scroll-mt-24 bg-surface/50">
      <div className="container-page grid items-center gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
        <Reveal className="min-w-0">
          <Eyebrow>{t.cloudSection.eyebrow}</Eyebrow>
          <h2 className="heading-section mt-4 text-foreground">{t.cloudSection.title}</h2>
          <p className="body-lead mt-4 text-muted-foreground">{t.cloudSection.description}</p>
          <Link
            to="/cloud-services"
            className="group mt-8 inline-flex min-h-13 items-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
          >
            {t.cloudSection.cta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5">
          {cloudProviders.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.name} — site oficial (abre em nova aba)`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:border-primary hover:shadow-card active:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer sm:p-7"
            >
              <img
                src={p.logo}
                alt={t.common.logoOf(p.name)}
                loading="lazy"
                className="max-h-9 w-auto max-w-[80%] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-11"
              />
              <p className="text-center text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                {p.name}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
