import { createFileRoute } from "@tanstack/react-router";
import { TechPage } from "@/components/site/TechPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tecnologias/aws")({
  head: () => pageHead("/tecnologias/aws", "Amazon - AWS ", " Datacosmos|Parceira AWS Select Partner: infraestrutura de nuvem, migração de banco de dados, modernização de aplicativos, EC2, RDS, Aurora, Lambda e EKS."),
  component: Page,
});

function Page() {
  return <TechPage id="aws" />;
}
