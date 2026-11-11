import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Licenciamento de Software | Datacosmos";
const description =
  "Estratégias de licenciamento para eficiência, conformidade e economia, com consultoria Microsoft e Oracle.";

export const Route = createFileRoute("/licenciamento")({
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
  component: LicenciamentoPage,
});

function LicenciamentoPage() {
  return <ServicePage id="licenciamento" />;
}
