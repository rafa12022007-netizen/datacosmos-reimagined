import { createFileRoute } from "@tanstack/react-router";
import { TechPage } from "@/components/site/TechPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tecnologias/oci")({
  head: () => pageHead("/tecnologias/oci", "Oracle Cloud - OCI ", " Datacosmos|Parceira Oracle do Brasil: infraestrutura OCI, migração de bancos de dados com zero downtime, Autonomous Database, monitoramento e segurança."),
  component: Page,
});

function Page() {
  return <TechPage id="oci" />;
}
