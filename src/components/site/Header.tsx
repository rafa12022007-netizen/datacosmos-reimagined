import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight, ChevronDown, Headset } from "lucide-react";
import logo from "@/assets/datacosmos-logo.png";
import { navLinks, primaryNavLinks, secondaryNavLinks } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

/** Links exibidos diretamente na barra desktop (Soluções vira dropdown). */
const desktopLinks = secondaryNavLinks.filter((l) => l.to !== "/contato" && l.to !== "/licenciamento");

export function Header() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const solutionsRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open && !solutionsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSolutionsOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        open &&
        panelRef.current &&
        !panelRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
      if (solutionsOpen && solutionsRef.current && !solutionsRef.current.contains(target)) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, solutionsOpen]);

  const navLinkClass =
    "whitespace-nowrap rounded-md px-2.5 py-2 text-[0.85rem] font-medium text-muted-foreground transition-colors hover:text-primary";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-background/0",
      )}
    >
      <div className="container-page flex h-16 items-center gap-2 md:h-20 sm:gap-3">
        <Link to="/" className="flex shrink-0 items-center" aria-label={t.common.homeAria}>
          <img
            src={logo}
            alt={t.common.logoAlt}
            width={594}
            height={86}
            className="h-5 w-auto min-[380px]:h-6 sm:h-7 md:h-8"
          />
        </Link>

        {/* Navegação desktop — sem hambúrguer */}
        <nav aria-label={t.common.mainNav} className="ml-auto hidden lg:block">
          <ul className="flex flex-nowrap items-center gap-0.5">
            <li className="shrink-0">
              <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className={navLinkClass}>
                {t.common.home}
              </Link>
            </li>

            <li className="relative shrink-0" ref={solutionsRef}>
              <button
                type="button"
                onClick={() => setSolutionsOpen((v) => !v)}
                aria-expanded={solutionsOpen}
                aria-controls="menu-solucoes"
                className={cn(navLinkClass, "inline-flex items-center gap-1")}
              >
                {t.nav["/solucoes"]}
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform duration-300", solutionsOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {solutionsOpen ? (
                  <motion.ul
                    id="menu-solucoes"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-border bg-background p-2 shadow-glow"
                  >
                    {[{ to: "/solucoes" } as const, ...primaryNavLinks.slice(1), { to: "/licenciamento" } as const].map(
                      (l) => (
                        <li key={l.to}>
                          <Link
                            to={l.to}
                            onClick={() => setSolutionsOpen(false)}
                            activeProps={{ className: "text-primary bg-surface" }}
                            className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-[0.9rem] font-semibold text-foreground transition-colors hover:bg-surface hover:text-primary"
                          >
                            {l.to === "/solucoes" ? t.common.seeAllSolutions : t.nav[l.to]}
                            <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                          </Link>
                        </li>
                      ),
                    )}
                  </motion.ul>
                ) : null}
              </AnimatePresence>
            </li>

            {desktopLinks.map((l) => (
              <li key={l.to} className="shrink-0">
                <Link to={l.to} activeProps={{ className: "text-primary" }} className={navLinkClass}>
                  {t.nav[l.to]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-3">
        <LanguageSwitcher className="hidden min-[400px]:inline-flex" />

        {/* CTA compacto: ícone + texto no desktop, só ícone em telas pequenas */}
        <Link
          to="/contato"
          title={t.common.talkToSpecialist}
          aria-label={t.common.talkToSpecialist}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full btn-primary shadow-soft hover:shadow-glow lg:flex lg:h-auto lg:w-auto lg:items-center lg:gap-2 lg:px-4 lg:py-2 lg:text-[0.8rem] lg:font-semibold"
        >
          <Headset className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline whitespace-nowrap">{t.common.talkToSpecialist}</span>
        </Link>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? t.common.closeMenu : t.common.openMenu}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-primary transition-colors hover:bg-surface-strong lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </div>


      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 top-16 z-40 bg-foreground/10 backdrop-blur-[2px] md:top-20 lg:hidden"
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
              className="absolute inset-x-0 top-full z-50 lg:hidden"
            >
              <nav
                aria-label={t.common.mobileNav}
                className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-[clamp(1rem,4vw,2.5rem)] pb-8 pt-4"
              >
                <ul className="flex flex-col">
                  {[{ to: "/" as const, label: t.common.home }, ...navLinks.map((l) => ({ to: l.to, label: t.nav[l.to] }))].map((l, i) => (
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
                        {t.nav[l.to]}
                        <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <Link
                  to="/contato"
                  onClick={() => setOpen(false)}
                  className="mt-6 flex min-h-13 items-center justify-center gap-2 rounded-full btn-primary px-6 text-base font-semibold shadow-soft"
                >
                  <Headset className="h-4 w-4" aria-hidden="true" />
                  {t.common.talkToSpecialist}
                </Link>
                <LanguageSwitcher className="mt-5" />
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
