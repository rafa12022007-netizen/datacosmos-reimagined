import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "@/assets/datacosmos-logo.png";
import { navLinks, primaryNavLinks, secondaryNavLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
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
      <div className="container-page flex h-16 items-center gap-3 md:h-20">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Datacosmos — página inicial">
          <img
            src={logo}
            alt="Datacosmos — Database and Cloud Services"
            width={594}
            height={86}
            className="h-7 w-auto md:h-8"
          />
        </Link>

        <nav aria-label="Navegação principal" className="ml-auto hidden lg:block">
          <ul className="flex flex-nowrap items-center gap-1">
            {primaryNavLinks.map((l) => (
              <li key={l.to} className="shrink-0">
                <Link
                  to={l.to}
                  activeProps={{ className: "text-primary" }}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-[0.85rem] font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/contato"
          className="ml-auto hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:bg-primary-light hover:shadow-glow lg:ml-2 lg:flex"
        >
          Fale com um especialista
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-primary transition-colors hover:bg-surface-strong lg:ml-1",
            "ml-auto lg:ml-1",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay para fechar ao clicar fora (desktop) */}
            <motion.div
              key="menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 top-16 z-40 bg-foreground/10 backdrop-blur-[2px] md:top-20"
              aria-hidden="true"
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="menu-panel"
              id="menu-principal"
              ref={panelRef}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-x-0 top-full z-50 lg:inset-x-auto lg:right-[clamp(1rem,4vw,2.5rem)] lg:w-80 lg:rounded-2xl lg:border lg:border-border lg:bg-background lg:shadow-glow"
            >
              {/* Mobile: todos os links */}
              <nav
                aria-label="Navegação móvel"
                className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-[clamp(1rem,4vw,2.5rem)] pb-8 pt-4 lg:hidden"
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

              {/* Desktop: links adicionais */}
              <nav aria-label="Navegação adicional" className="hidden p-3 lg:block">
                <ul className="flex flex-col">
                  {secondaryNavLinks.map((l, i) => (
                    <motion.li
                      key={l.to}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.03 * i }}
                    >
                      <Link
                        to={l.to}
                        onClick={() => setOpen(false)}
                        activeProps={{ className: "text-primary bg-surface" }}
                        className="flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-[0.95rem] font-semibold text-foreground transition-colors hover:bg-surface hover:text-primary"
                      >
                        {l.label}
                        <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
