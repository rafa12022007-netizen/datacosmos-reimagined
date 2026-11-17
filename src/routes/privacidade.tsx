import { createFileRoute } from "@tanstack/react-router";
import { useExtra } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Primitives";

export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead(
      "/privacidade",
      "Política de Privacidade – LGPD | Datacosmos",
      "Política de Privacidade e LGPD da Datacosmos Consultoria Ltda: coleta, uso, retenção, segurança de dados, cookies e seus direitos.",
    ),
  component: Page,
});

const linkify = (text: string) => {
  const email = "diretoria@datacosmos.com.br";
  if (!text.includes(email)) return text;
  const [before, after] = text.split(email);
  return (
    <>
      {before}
      <a href={`mailto:${email}`} className="font-semibold text-primary underline-offset-4 hover:underline">
        {email}
      </a>
      {after}
    </>
  );
};

function Page() {
  const page = useExtra().privacy;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.preamble[1]} />
      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[16rem_1fr]">
          <nav aria-label={page.tocTitle} className="min-w-0 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{page.tocTitle}</p>
              <ol className="mt-3 grid gap-1 text-sm">
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="block rounded-lg px-2 py-1.5 text-muted-foreground transition-colors hover:bg-surface hover:text-primary">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="min-w-0 max-w-3xl">
            <Reveal>
              <p className="body-lead text-muted-foreground">{page.preamble[0]}</p>
            </Reveal>
            {page.sections.map((s) => (
              <article key={s.id} id={s.id} className="mt-10 scroll-mt-28">
                <h2 className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-bold text-foreground">{s.title}</h2>
                {s.blocks.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i} className="mt-3 leading-relaxed text-muted-foreground">{linkify(b)}</p>
                  ) : (
                    <ul key={i} className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                      {b.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  ),
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
