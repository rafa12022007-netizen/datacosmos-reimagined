import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Database Services | Datacosmos";
const description =
  "Suporte especializado e monitoramento contínuo em banco de dados, além de projetos customizados garantindo máxima eficiência e escalabilidade.";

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
  return (
    <ServicePage
      id="database-services"
      intro="Administração, sustentação e otimização de bancos de dados em ambientes críticos — Oracle, SQL Server, MySQL, PostgreSQL e ClickHouse — conduzidas por uma equipe de especialistas."
      highlights={[
        {
          title: "Sustentação especializada",
          text: "Time de DBAs acompanhando o dia a dia da operação e atuando também em situações de alta complexidade.",
        },
        {
          title: "Performance e tuning",
          text: "Análise minuciosa do ambiente para elevar performance e disponibilidade nos momentos mais críticos.",
        },
        {
          title: "Projetos customizados",
          text: "Upgrades, migrações e projetos de banco de dados desenhados para a necessidade de cada cliente.",
        },
      ]}
    />
  );
}
