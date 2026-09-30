import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Quote } from "lucide-react";
import { segmentKeys, testimonials } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionTitle } from "@/components/site/Primitives";
import { CTASection } from "@/components/site/CTASection";

const title = "Quem somos | Datacosmos";
const description =
  "Fundada em 2019, a Datacosmos é uma consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud.";

export const Route = createFileRoute("/sobre")({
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
  component: SobrePage,
});

function SobrePage() {
  const t = useT();
  const page = t.pages.sobre;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} />

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
          <Reveal className="min-w-0">
            <h2 className="heading-section text-foreground">{page.heading}</h2>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <p className="body-lead text-muted-foreground">{page.paragraphOne}</p>
            <p className="body-lead mt-4 text-muted-foreground">{page.paragraphTwo}</p>
            <Link
              to="/solucoes"
              className="group mt-8 inline-flex min-h-13 items-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
            >
              {t.common.knowOurSolutions}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/50">
        <div className="container-page">
          <SectionTitle eyebrow={t.segments.label} title={t.segments.title} />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {segmentKeys.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl border border-border bg-card px-4 py-5 text-center text-sm font-semibold uppercase tracking-wide text-foreground shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
              >
                {t.segments.items[key]}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionTitle eyebrow={page.testimonialsEyebrow} title={page.testimonialsTitle} />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-6 lg:grid-cols-2">
            {testimonials.map((item, i) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
              >
                <Quote className="h-7 w-7 text-primary" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {page.testimonials[item.id]}
                </p>
                <footer className="mt-5 text-sm font-bold text-foreground">
                  {item.author} — <span className="text-primary">{item.company}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
