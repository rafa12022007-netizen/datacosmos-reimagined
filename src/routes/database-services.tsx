import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Database Services | Datacosmos";
const description =
  "Potencialize seus dados com soluções avançadas e personalizadas de administração, monitoramento e migração de bancos de dados.";

export const Route = createFileRoute("/database-services")({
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
  component: DatabaseServicesPage,
});

function DatabaseServicesPage() {
  return <ServicePage id="database-services" />;
}
