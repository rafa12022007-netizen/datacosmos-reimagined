import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Solutions } from "@/components/site/Solutions";
import { CloudServices } from "@/components/site/CloudServices";
import { Specialists } from "@/components/site/Specialists";
import { Partners } from "@/components/site/Partners";
import { Blog } from "@/components/site/Blog";
import { CTASection } from "@/components/site/CTASection";

const title = "Datacosmos | Especialistas em Gestão de Cloud e Banco de Dados";
const description =
  "Impulsionamos sua liderança no mercado com soluções de cloud e banco de dados customizadas, garantindo eficiência operacional e inovação acelerada.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <CloudServices />
      <Specialists />
      <Solutions />
      <Partners />
      <Blog />
      <CTASection />
    </>
  );
}
