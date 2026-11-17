import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useExtra } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Primitives";

export const Route = createFileRoute("/tecnologias/saveincloud")({
  head: () =>
    pageHead(
      "/tecnologias/saveincloud",
      "SaveInCloud | Datacosmos",
      "Parceria Datacosmos e SaveinCloud: pacotes de consultoria em banco de dados e middleware, instalação Oracle, diagnóstico e contratos de suporte.",
    ),
  component: Page,
});

function Page() {
  const page = useExtra().saveincloud;
  const fields = ["tech", "goal", "benefits", "packages", "conditions"] as const;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.intro} />
      <section className="section-y">
        <div className="container-page">
          <Reveal className="max-w-3xl">
            <h2 className="heading-section text-foreground">{page.packagesTitle}</h2>
          </Reveal>
          <ol className="mt-[clamp(1.5rem,3vw,2.5rem)] grid gap-5 md:grid-cols-2">
            {page.packages.map((pkg, i) => (
              <motion.li
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                whileHover={{ y: -5 }}
                className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <h3 className="min-w-0 pt-1.5 text-lg font-bold text-foreground">{pkg.title}</h3>
                </div>
                <dl className="mt-4 grid gap-3 text-sm">
                  {fields.map((f) =>
                    pkg[f] ? (
                      <div key={f}>
                        <dt className="font-semibold text-primary">{page.fieldLabels[f]}</dt>
                        <dd className="mt-0.5 leading-relaxed text-muted-foreground">{pkg[f]}</dd>
                      </div>
                    ) : null,
                  )}
                </dl>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <CTASection />
    </>
  );
}
