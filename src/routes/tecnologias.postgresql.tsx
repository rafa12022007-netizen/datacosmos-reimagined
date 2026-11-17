import { createFileRoute } from "@tanstack/react-router";
import { TechPage } from "@/components/site/TechPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tecnologias/postgresql")({
  head: () => pageHead("/tecnologias/postgresql", "PostgreSQL ", " Datacosmos|Serviços especializados em PostgreSQL: implementação, upgrade, cluster, replicação, monitoramento, suporte 24/7 e tuning."),
  component: Page,
});

function Page() {
  return <TechPage id="postgresql" />;
}
