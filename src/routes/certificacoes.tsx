import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { companyNumbers } from "@/lib/site-data";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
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
  return (
    <>
      <PageHero
        eyebrow="Certificações"
        title="Certificações e números que impressionam"
        description="Parcerias oficiais com os principais fabricantes de tecnologia e um histórico construído em ambientes corporativos críticos."
      />

      <section className="section-y">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {companyNumbers.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="min-w-0 rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-colors duration-300 hover:border-primary"
            >
              <p className="text-3xl font-black tracking-tight text-primary sm:text-4xl">{n.value}</p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{n.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Partners />
      <CTASection />
    </>
  );
}
