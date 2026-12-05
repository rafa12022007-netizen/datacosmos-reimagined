import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import logoWhite from "@/assets/datacosmos-logo-white.png";
import {
  ADDRESS,
  CONTACT_EMAIL,
  CONTACT_HREF,
  INSTAGRAM_HREF,
  LINKEDIN_HREF,
} from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { useExtra } from "@/lib/content";

const columns = [
  { titleKey: "company", links: ["/sobre", "/certificacoes", "/parceiros", "/blog", "/vagas", "/canal-de-denuncias"] },
  {
    titleKey: "solutions",
    links: ["/cloud-services", "/database-services", "/projetos-de-ti", "/licenciamento", "/tecnologias/aws", "/tecnologias/oci", "/tecnologias/postgresql", "/tecnologias/saveincloud"],
  },
] as const;

export function Footer() {
  const t = useT();
  const x = useExtra();
  const label = (to: string) =>
    (x.labels as Record<string, string>)[to] ?? (t.nav as Record<string, string>)[to] ?? to;

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-[clamp(3rem,6vw,4.5rem)] sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label={t.common.homeAria} className="inline-flex">
            <img
              src={logoWhite}
              alt={t.common.logoAlt}
              width={340}
              height={49}
              loading="lazy"
              className="h-8 w-auto sm:h-9"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">{t.footer.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a
              href={LINKEDIN_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.linkedinAria}
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-muted/25 text-ink-foreground transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.instagramAria}
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-muted/25 text-ink-foreground transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.titleKey} aria-label={t.footer[col.titleKey]} className="min-w-0">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-ink-foreground">
              {t.footer[col.titleKey]}
            </h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((to) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-ink-muted transition-colors hover:text-primary-glow">
                    {label(to)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-ink-foreground">
            {t.footer.contact}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>
              <a
                href={CONTACT_HREF}
                className="flex items-start gap-2 break-words transition-colors hover:text-primary-glow"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-all">{CONTACT_EMAIL}</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">{ADDRESS}</span>
            </li>
            <li>
              <Link to="/contato" className="transition-colors hover:text-primary-glow">
                {t.footer.contactCta}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-muted/20">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <Link to="/privacidade" className="transition-colors hover:text-primary-glow">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
