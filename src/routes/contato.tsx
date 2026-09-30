import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS, CONTACT_EMAIL, CONTACT_HREF, WHATSAPP_HREF, segmentKeys } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionTitle } from "@/components/site/Primitives";

const title = "Contato | Datacosmos";
const description =
  "Entre em contato com a Datacosmos para saber como podemos ajudar sua empresa a otimizar o uso da cloud e do banco de dados.";

export const Route = createFileRoute("/contato")({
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
  component: ContatoPage,
});

const field =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

function ContatoPage() {
  const t = useT();
  const page = t.pages.contato;
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} />

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="min-w-0">
            <form
              className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const body = [
                  `${page.name}: ${data.get("nome")}`,
                  `${page.email}: ${data.get("email")}`,
                  `${page.company}: ${data.get("empresa")}`,
                  `${page.phone}: ${data.get("telefone")}`,
                  "",
                  String(data.get("mensagem") ?? ""),
                ].join("\n");
                window.location.href = `${CONTACT_HREF}?subject=${encodeURIComponent(
                  page.mailSubject,
                )}&body=${encodeURIComponent(body)}`;
                setSent(true);
              }}
            >
              <h2 className="text-xl font-bold text-foreground">{page.formTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{page.formSubtitle}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.name}
                  <input
                    name="nome"
                    required
                    className={`mt-2 ${field}`}
                    placeholder={page.namePlaceholder}
                    onInvalid={(e) => e.currentTarget.setCustomValidity(page.nameRequired)}
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.email}
                  <input
                    name="email"
                    type="email"
                    required
                    className={`mt-2 ${field}`}
                    placeholder={page.emailPlaceholder}
                    onInvalid={(e) => e.currentTarget.setCustomValidity(page.emailRequired)}
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.company}
                  <input name="empresa" className={`mt-2 ${field}`} placeholder={page.companyPlaceholder} />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  {page.phone}
                  <input name="telefone" className={`mt-2 ${field}`} placeholder={page.phonePlaceholder} />
                </label>
              </div>

              <label className="mt-4 block text-sm font-medium text-foreground">
                {page.message}
                <textarea
                  name="mensagem"
                  rows={5}
                  className={`mt-2 ${field} resize-y`}
                  placeholder={page.messagePlaceholder}
                />
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-13 w-full items-center justify-center rounded-full btn-primary px-7 text-base font-semibold shadow-soft hover:shadow-glow sm:w-auto"
              >
                {page.submit}
              </button>

              {sent ? (
                <p className="mt-4 text-sm font-medium text-primary" role="status">
                  {page.sent}
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <ul className="grid gap-4">
              <li>
                <a
                  href={CONTACT_HREF}
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">{page.emailCardTitle}</span>
                    <span className="mt-1 block break-all text-sm text-muted-foreground">{CONTACT_EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">{page.whatsappCardTitle}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{page.whatsappCardText}</span>
                  </span>
                </a>
              </li>
              <li className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-foreground">{page.addressCardTitle}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{ADDRESS}</span>
                </span>
              </li>
              <li className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-surface/60 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-background text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 text-sm text-muted-foreground">{page.phoneCardText}</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/50">
        <div className="container-page">
          <SectionTitle eyebrow={t.segments.label} title={t.segments.title} align="center" />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {segmentKeys.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card px-4 py-5 text-center text-sm font-semibold uppercase tracking-wide text-foreground shadow-soft"
              >
                {t.segments.items[key]}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
