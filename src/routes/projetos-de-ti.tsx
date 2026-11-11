import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Projetos de TI | Datacosmos";
const description =
  "Transformamos tecnologia em valor real para seu negócio com diagnósticos, projetos de cloud, banco de dados, DevOps e SRE.";

export const Route = createFileRoute("/projetos-de-ti")({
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
  component: ProjetosPage,
});

function ProjetosPage() {
  return <ServicePage id="projetos-de-ti" />;
}
