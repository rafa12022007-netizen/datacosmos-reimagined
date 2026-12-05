import { createFileRoute, Link } from "@tanstack/react-router";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import illustration from "@/assets/vagas-illustration.jpg";
import { useExtra } from "@/lib/content";
import { CONTACT_EMAIL, CONTACT_HREF, LINKEDIN_HREF } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Primitives";

export const Route = createFileRoute("/vagas")({
  head: () =>
    pageHead(
      "/vagas",
      "Oportunidades de emprego | Datacosmos",
      "Trabalhe na Datacosmos: veja as vagas disponíveis ou envie seu currículo para comercial@datacosmos.com.br.",
    ),
  component: Page,
});

function Page() {
  const page = useExtra().jobs;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} />
      <section className="section-y">
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="min-w-0 text-center">
            <p className="body-lead text-muted-foreground">
              {page.noJobs}
              <br />
              {page.inviteStart}{" "}
              <Link to="/contato" className="font-bold text-foreground transition-colors hover:text-primary">
                {page.inviteLink}
              </Link>{" "}
              {page.inviteEnd}
            </p>
            <img
              src={illustration}
              alt={page.illustrationAlt}
              width={1024}
              height={768}
              loading="lazy"
              className="mx-auto mt-8 w-full max-w-xl rounded-3xl"
            />
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
              <p className="leading-relaxed text-foreground">{page.manifesto}</p>
              <ul className="mt-6 grid gap-3 border-t border-border pt-6 text-sm">
                <li>
                  <Link to="/contato" className="inline-flex items-center gap-2 font-medium text-primary hover:underline">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {page.contactLink}
                  </Link>
                </li>
                <li>
                  <a href={CONTACT_HREF} className="inline-flex items-center gap-2 break-all font-medium text-primary hover:underline">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
              <a
                href={LINKEDIN_HREF}
                target="_blank"
                rel="noreferrer"
                aria-label={page.linkedinAria}
                className="mt-5 grid h-11 w-11 place-items-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
