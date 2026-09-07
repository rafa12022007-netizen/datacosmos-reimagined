import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Solutions } from "@/components/site/Solutions";
import { CloudServices } from "@/components/site/CloudServices";
import { Specialists } from "@/components/site/Specialists";
import { Partners } from "@/components/site/Partners";
import { Blog } from "@/components/site/Blog";
import { CTASection } from "@/components/site/CTASection";

const title = "Datacosmos | Cloud, Banco de Dados e Infraestrutura";
const description =
  "Transformamos sua infraestrutura tecnológica com soluções avançadas de banco de dados e infraestrutura cloud. Especialistas em Cloud e Database Services.";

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
