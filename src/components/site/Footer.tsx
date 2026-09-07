import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import logoWhite from "@/assets/datacosmos-logo-white.png";
import {
  ADDRESS,
  CONTACT_EMAIL,
  CONTACT_HREF,
  INSTAGRAM_HREF,
  LINKEDIN_HREF,
  PRIVACY_HREF,
} from "@/lib/site-data";

const columns = [
  {
    title: "Empresa",
    links: [
      { label: "Quem somos", to: "/sobre" as const },
      { label: "Certificações", to: "/certificacoes" as const },
      { label: "Parceiros", to: "/parceiros" as const },
      { label: "Blog", to: "/blog" as const },
    ],
  },
  {
    title: "Soluções",
    links: [
      { label: "Cloud Services", to: "/cloud-services" as const },
      { label: "Database Services", to: "/database-services" as const },
      { label: "Projetos de TI", to: "/projetos-de-ti" as const },
      { label: "Licenças de software", to: "/licenciamento" as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-[clamp(3rem,6vw,4.5rem)] sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="Datacosmos — página inicial" className="inline-flex">
            <img
              src={logoWhite}
              alt="Datacosmos — Database and Cloud Services"
              width={340}
              height={49}
              loading="lazy"
              className="h-8 w-auto sm:h-9"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
            Consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={LINKEDIN_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label="Datacosmos no LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-muted/25 text-ink-foreground transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label="Datacosmos no Instagram"
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-muted/25 text-ink-foreground transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="min-w-0">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-ink-foreground">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-ink-muted transition-colors hover:text-primary-glow"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="min-w-0">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-ink-foreground">Contato</h2>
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
                Fale com um especialista
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-muted/20">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© DataCosmos — Todos os direitos reservados.</p>
          <a
            href={PRIVACY_HREF}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-primary-glow"
          >
            Política de privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
