import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { companyNumberKeys } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
import { CountUp } from "@/components/site/CountUp";
import { CTASection } from "@/components/site/CTASection";

const title = "Certificações | Datacosmos";
const description =
  "Certificações e números da Datacosmos em projetos de cloud, banco de dados e infraestrutura corporativa.";

export const Route = createFileRoute("/certificacoes")({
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
  component: CertificacoesPage,
});

function CertificacoesPage() {
  const t = useT();
  const page = t.pages.certificacoes;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} />

      <section className="section-y">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {companyNumberKeys.map((key, i) => {
            const n = page.numbers[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="min-w-0 rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
              >
                <p className="text-3xl font-black tracking-tight text-primary sm:text-4xl">
                  <CountUp value={n.value} />
                </p>
                <p className="mt-2 text-sm font-medium text-muted-foreground">{n.label}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Partners />
      <CTASection />
    </>
  );
}
