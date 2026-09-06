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
  return (
    <ServicePage
      id="licenciamento"
      intro="Licenciamento de banco de dados e software com apoio consultivo: entendemos o seu cenário e indicamos o modelo adequado à necessidade real da sua empresa, para produtos Oracle e Microsoft."
      highlights={[
        {
          title: "Apoio consultivo",
          text: "Analisamos o uso atual e orientamos a decisão antes da compra, sem licenças desnecessárias.",
        },
        {
          title: "Oracle e Microsoft",
          text: "Experiência prática com os modelos de licenciamento dos dois principais fabricantes.",
        },
        {
          title: "Licenciamento em nuvem",
          text: "Orientação sobre como as licenças se comportam em ambientes cloud e híbridos.",
        },
      ]}
    />
  );
}
