import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS, CONTACT_EMAIL, CONTACT_HREF, WHATSAPP_HREF, segments } from "@/lib/site-data";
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
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Você tem o problema, a gente tem a solução"
        description="Entre em contato para explicarmos melhor como podemos ajudar sua empresa a otimizar o uso da cloud e trazer ainda mais resultados."
      />

      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="min-w-0">
            <form
              className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const body = [
                  `Nome: ${data.get("nome")}`,
                  `E-mail: ${data.get("email")}`,
                  `Empresa: ${data.get("empresa")}`,
                  `Telefone: ${data.get("telefone")}`,
                  "",
                  String(data.get("mensagem") ?? ""),
                ].join("\n");
                window.location.href = `${CONTACT_HREF}?subject=${encodeURIComponent(
                  "Contato pelo site — Datacosmos",
                )}&body=${encodeURIComponent(body)}`;
                setSent(true);
              }}
            >
              <h2 className="text-xl font-bold text-foreground">Fale com um especialista</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Preencha os dados e um dos nossos consultores entrará em contato.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="min-w-0 text-sm font-medium text-foreground">
                  Nome
                  <input name="nome" required className={`mt-2 ${field}`} placeholder="Seu nome" />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  E-mail
                  <input
                    name="email"
                    type="email"
                    required
                    className={`mt-2 ${field}`}
                    placeholder="voce@empresa.com.br"
                  />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  Empresa
                  <input name="empresa" className={`mt-2 ${field}`} placeholder="Nome da empresa" />
                </label>
                <label className="min-w-0 text-sm font-medium text-foreground">
                  Telefone
                  <input name="telefone" className={`mt-2 ${field}`} placeholder="(11) 90000-0000" />
                </label>
              </div>

              <label className="mt-4 block text-sm font-medium text-foreground">
                Mensagem
                <textarea
                  name="mensagem"
                  rows={5}
                  className={`mt-2 ${field} resize-y`}
                  placeholder="Como podemos ajudar?"
                />
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow sm:w-auto"
              >
                Enviar
              </button>

              {sent ? (
                <p className="mt-4 text-sm font-medium text-primary" role="status">
                  Obrigado(a)! Abrimos seu e-mail com a mensagem pronta para envio.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <ul className="grid gap-4">
              <li>
                <a
                  href={CONTACT_HREF}
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">Enviar um e-mail agora</span>
                    <span className="mt-1 block break-all text-sm text-muted-foreground">{CONTACT_EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">Falar por WhatsApp agora</span>
                    <span className="mt-1 block text-sm text-muted-foreground">Atendimento comercial</span>
                  </span>
                </a>
              </li>
              <li className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-foreground">Onde estamos</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{ADDRESS}</span>
                </span>
              </li>
              <li className="flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-surface/60 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-background text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 text-sm text-muted-foreground">
                  Prefere falar por telefone? Envie uma mensagem e retornamos a ligação.
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/50">
        <div className="container-page">
          <SectionTitle eyebrow="Segmentos" title="Atendemos a diversos segmentos" align="center" />
          <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {segments.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card px-4 py-5 text-center text-sm font-semibold uppercase tracking-wide text-foreground shadow-soft"
              >
                {s}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
