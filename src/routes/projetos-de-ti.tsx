import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Projetos de TI | Datacosmos";
const description =
  "Projetos inovadores de cloud e banco de dados para impulsionar a performance e a segurança do seu negócio.";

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
  return (
    <ServicePage
      id="projetos-de-ti"
      intro="Analisamos, projetamos e implementamos soluções personalizadas e complexas de infraestrutura, cloud e banco de dados — do desenho da arquitetura à entrega do ambiente em produção."
      highlights={[
        {
          title: "Do diagnóstico à entrega",
          text: "Levantamento do cenário atual, desenho da solução e execução acompanhada de ponta a ponta.",
        },
        {
          title: "Ambientes críticos",
          text: "Projetos de alta disponibilidade e segurança para operações que não podem parar.",
        },
        {
          title: "Oracle Database Appliance",
          text: "Apoio na escolha e no dimensionamento do ODA ideal para a necessidade do seu negócio.",
        },
      ]}
    />
  );
}
