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
  return (
    <ServicePage
      id="cloud-services"
      intro="Nossos especialistas em Cloud garantem uma gestão de infraestrutura robusta, com monitoramento através de dashboards exclusivos para otimizar sua operação — em AWS, Oracle Cloud, Google Cloud e Microsoft Azure."
      highlights={[
        {
          title: "Infraestrutura sob medida",
          text: "Arquiteturas de IaaS, PaaS e DBaaS desenhadas para a realidade e o orçamento do seu negócio.",
        },
        {
          title: "Migração para a nuvem",
          text: "Planejamento e execução de migrações com foco em continuidade, segurança e performance.",
        },
        {
          title: "Monitoramento contínuo",
          text: "Dashboards exclusivos e acompanhamento do ambiente para antecipar problemas antes do impacto.",
        },
      ]}
    />
  );
}
