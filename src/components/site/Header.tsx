import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/datacosmos-logo.png";
import { navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-background/0",
      )}
    >
      <div className="container-page flex h-16 items-center gap-4 md:h-20">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Datacosmos — página inicial">
          <img
            src={logo}
            alt="Datacosmos — Database and Cloud Services"
            width={594}
            height={86}
            className="h-7 w-auto md:h-8"
          />
        </Link>

        <nav aria-label="Navegação principal" className="ml-auto hidden xl:block">
          <ul className="flex flex-nowrap items-center gap-0.5">
            {navLinks.map((l) => (
              <li key={l.to} className="shrink-0">
                <Link
                  to={l.to}
                  activeProps={{ className: "text-primary" }}
                  className="whitespace-nowrap rounded-md px-2.5 py-2 text-[0.82rem] font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/contato"
          className="ml-auto hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow xl:ml-4 xl:flex"
        >
          Fale com um especialista
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-foreground transition-colors hover:border-border-strong hover:text-primary xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="xl:hidden"
          >
            <nav
              aria-label="Navegação móvel"
              className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-[clamp(1rem,4vw,2.5rem)] pb-8 pt-4"
            >
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.03 * i }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="flex min-h-13 items-center justify-between border-b border-border py-3 text-lg font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {l.label}
                      <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/contato"
                onClick={() => setOpen(false)}
                className="mt-6 flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-soft"
              >
                Fale com um especialista
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
