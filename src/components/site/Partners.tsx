import { motion } from "motion/react";
import { partners } from "@/lib/site-data";
import { SectionTitle } from "./Primitives";

export function Partners({ showTitle = true }: { showTitle?: boolean }) {
  return (
    <section className="section-y bg-surface/50">
      <div className="container-page">
        {showTitle ? (
          <SectionTitle
            eyebrow="Parceiros"
            align="center"
            title="Parceria com as melhores empresas de tecnologia do mundo"
          />
        ) : null}

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
          {partners.map((p, i) => (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.05 }}
              whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              className="flex h-20 min-w-0 items-center justify-center rounded-2xl border border-border bg-card p-4 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary sm:h-24"
            >
              <img
                src={p.logo}
                alt={`Logo ${p.name}`}
                loading="lazy"
                className="max-h-10 w-auto max-w-[80%] object-contain sm:max-h-12"
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
