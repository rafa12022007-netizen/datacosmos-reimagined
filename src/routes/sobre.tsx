import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import { useExtra } from "@/lib/content";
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
  const x = useExtra();

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={x.labels["/sobre"]} description={x.about.mission} />

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-2">
          {[
            { title: x.about.missionTitle, text: x.about.mission },
            { title: x.about.originTitle, text: x.about.origin },
          ].map((block, i) => (
            <Reveal key={block.title} delay={i * 0.1} className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <h2 className="heading-section text-foreground">{block.title}</h2>
              <p className="body-lead mt-4 text-muted-foreground">{block.text}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="min-w-0 lg:col-span-2">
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
