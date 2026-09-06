import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
import { CloudServices } from "@/components/site/CloudServices";
import { CTASection } from "@/components/site/CTASection";

const title = "Parceiros | Datacosmos";
const description =
  "Parceria com as melhores empresas de tecnologia do mundo: AWS, Oracle, Google Cloud, Microsoft, Red Hat, MongoDB, PostgreSQL, MySQL, ClickHouse e mais.";

export const Route = createFileRoute("/parceiros")({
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
  component: ParceirosPage,
});

function ParceirosPage() {
  return (
    <>
      <PageHero
        eyebrow="Parceiros"
        title="Parceria com as melhores empresas de tecnologia do mundo"
        description="Trabalhamos lado a lado com os principais fabricantes de cloud e banco de dados para entregar a solução certa para cada necessidade."
      />
      <Partners showTitle={false} />
      <CloudServices />
      <CTASection />
    </>
  );
}
