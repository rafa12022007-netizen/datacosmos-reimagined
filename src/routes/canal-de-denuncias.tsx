import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useExtra } from "@/lib/content";
import { CONTACT_HREF } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Primitives";

export const Route = createFileRoute("/canal-de-denuncias")({
  head: () =>
    pageHead(
      "/canal-de-denuncias",
      "Canal de Denúncias | Datacosmos",
      "Canal seguro para relatos à Datacosmos, apurados com confidencialidade, imparcialidade e preservação do anonimato.",
    ),
  component: Page,
});

const field =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

function Page() {
  const page = useExtra().whistle;
  const [sent, setSent] = useState(false);
  const req = {
    required: true,
    onInvalid: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => e.currentTarget.setCustomValidity(page.required),
    onInput: (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => e.currentTarget.setCustomValidity(""),
  };
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.paragraphs[0]} />
      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="min-w-0">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            {page.paragraphs.slice(1).map((p) => (
              <p key={p} className="body-lead mt-5 text-muted-foreground">{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <form
              className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                const d = new FormData(e.currentTarget);
                const body = [
                  `${page.name.replace(" *", "")}: ${d.get("nome")}`,
                  `${page.phone}: ${d.get("telefone")}`,
                  `${page.email.replace(" *", "")}: ${d.get("email")}`,
                  `${page.company}: ${d.get("empresa")}`,
                  "",
                  String(d.get("relato") ?? ""),
                ].join("\n");
                window.location.href = `${CONTACT_HREF}?subject=${encodeURIComponent(
                  `${page.mailSubject}: ${d.get("assunto")}`,
                )}&body=${encodeURIComponent(body)}`;
                setSent(true);
              }}
            >
              <h2 className="text-xl font-bold text-foreground">{page.formTitle}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.name}
                  <input name="nome" autoComplete="name" className={`mt-2 ${field}`} {...req} />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.phone}
                  <input name="telefone" type="tel" autoComplete="tel" className={`mt-2 ${field}`} />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.email}
                  <input name="email" type="email" autoComplete="email" className={`mt-2 ${field}`} {...req} />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.company}
                  <input name="empresa" autoComplete="organization" className={`mt-2 ${field}`} />
                </label>
              </div>
              <label className="mt-4 block text-sm font-medium text-foreground">
                {page.subject}
                <input name="assunto" className={`mt-2 ${field}`} {...req} />
              </label>
              <label className="mt-4 block text-sm font-medium text-foreground">
                {page.report}
                <textarea name="relato" rows={6} placeholder={page.reportPlaceholder} className={`mt-2 ${field} resize-y`} {...req} />
              </label>
              <button
                type="submit"
                className="mt-6 inline-flex min-h-13 w-full items-center justify-center rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow sm:w-auto"
              >
                {page.submit}
              </button>
              {sent ? (
                <p className="mt-4 text-sm font-medium text-primary" role="status">{page.sent}</p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
