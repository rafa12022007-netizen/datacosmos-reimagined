import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Partners } from "@/components/site/Partners";
import { Reveal } from "@/components/site/Primitives";
import { CTASection } from "@/components/site/CTASection";

const title = "Conheça a Datacosmos | Datacosmos";
const description =
  "A Datacosmos tem a missão de impulsionar empresas através do melhor e mais eficiente uso de dados, análises e nuvens.";

export const Route = createFileRoute("/sobre")({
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
  component: SobrePage,
});

function SobrePage() {
  const t = useT();
  const page = t.pages.sobre;

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} />

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
          <Reveal className="min-w-0">
            <h2 className="heading-section text-foreground">{page.heading}</h2>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <p className="body-lead text-muted-foreground">{page.paragraphOne}</p>
            <p className="body-lead mt-4 text-muted-foreground">{page.paragraphTwo}</p>
            <Link
              to="/solucoes"
              className="group mt-8 inline-flex min-h-13 items-center gap-2 rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow"
            >
              {t.common.knowOurSolutions}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      <Partners />
      <CTASection />
    </>
  );
}
