import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
import { CloudServices } from "@/components/site/CloudServices";
import { CTASection } from "@/components/site/CTASection";
import { useT } from "@/lib/i18n";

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
  const t = useT();
  return (
    <>
      <PageHero
        eyebrow={t.pages.parceiros.eyebrow}
        title={t.pages.parceiros.title}
        description={t.pages.parceiros.description}
      />
      <Partners showTitle={false} />
      <CloudServices />
      <CTASection />
    </>
  );
}
