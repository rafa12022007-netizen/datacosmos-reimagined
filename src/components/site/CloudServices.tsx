import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CONTACT_HREF, cloudProviders } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./Primitives";

export function CloudServices() {
  return (
    <section id="cloud-services" className="section-y scroll-mt-24 bg-surface/50">
      <div className="container-page grid items-center gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
        <Reveal className="min-w-0">
          <Eyebrow>Cloud Services</Eyebrow>
          <h2 className="heading-section mt-4 text-foreground">
            Soluções de infraestrutura Cloud sob medida
          </h2>
          <p className="body-lead mt-4 text-muted-foreground">
            Soluções de infraestrutura cloud sob medida para escalar, inovar e garantir a eficiência
            operacional do seu negócio.
          </p>
          <a
            href={CONTACT_HREF}
            className="group mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow"
          >
            Fale com um especialista
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5">
          {cloudProviders.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft transition-colors duration-300 hover:border-primary sm:p-7"
            >
              <img
                src={p.logo}
                alt={`Logo ${p.name}`}
                loading="lazy"
                width={151}
                height={143}
                className="h-12 w-auto max-w-full object-contain sm:h-14"
              />
              <p className="text-center text-sm font-semibold text-foreground">{p.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
