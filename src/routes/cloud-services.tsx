import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Cloud Services | Datacosmos";
const description =
  "Excelência em cloud de IaaS, PaaS, DBaaS, Kubernetes e migração para a nuvem, com gestão de infraestrutura robusta e monitoramento contínuo.";

export const Route = createFileRoute("/cloud-services")({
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
  component: CloudServicesPage,
});

function CloudServicesPage() {
  return <ServicePage id="cloud-services" />;
}
