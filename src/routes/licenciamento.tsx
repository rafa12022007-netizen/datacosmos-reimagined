import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Licenças de software | Datacosmos";
const description =
  "Apoio consultivo para adquirir a licença adequada à sua necessidade, para os produtos Oracle e Microsoft.";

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
