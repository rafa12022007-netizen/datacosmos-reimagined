import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight, ChevronDown, Headset } from "lucide-react";
import logo from "@/assets/datacosmos-logo.png";
import { directLinks, menuGroups } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { useExtra } from "@/lib/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

type GroupKey = (typeof menuGroups)[number]["key"];

export function Header() {
  const t = useT();
  const x = useExtra();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<GroupKey | null>(null);
  const [mobileGroup, setMobileGroup] = useState<GroupKey | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open && !openGroup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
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
      if (openGroup && navRef.current && !navRef.current.contains(target)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, openGroup]);

  const navLinkClass =
    "whitespace-nowrap rounded-md px-2 py-2 text-[0.85rem] font-medium text-muted-foreground transition-colors hover:text-primary";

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
            className="h-5 w-auto min-[380px]:h-6 sm:h-7 lg:h-6 xl:h-8"
          />
        </Link>

        {/* Navegação desktop — sem hambúrguer */}
        <nav aria-label={t.common.mainNav} className="ml-auto hidden lg:block">
          <ul ref={navRef} className="flex flex-nowrap items-center gap-0">
            <li className="shrink-0">
              <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className={navLinkClass}>
                {t.common.home}
              </Link>
            </li>

            {menuGroups.map((g) => {
              const isOpen = openGroup === g.key;
              const id = `menu-${g.key}`;
              return (
                <li key={g.key} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpenGroup(isOpen ? null : g.key)}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    className={cn(navLinkClass, "inline-flex items-center gap-1")}
                  >
                    {x.menu[g.key]}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform duration-300", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen ? (
                      <motion.ul
                        id={id}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-border bg-background p-2 shadow-glow"
                      >
                        {g.links.map((to) => (
                          <li key={to}>
                            <Link
                              to={to}
                              onClick={() => setOpenGroup(null)}
                              activeProps={{ className: "text-primary bg-surface" }}
                              className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-[0.9rem] font-semibold text-foreground transition-colors hover:bg-surface hover:text-primary"
                            >
                              {x.labels[to]}
                              <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}

            {directLinks.map((to) => (
              <li key={to} className="shrink-0">
                <Link to={to} activeProps={{ className: "text-primary" }} className={navLinkClass}>
                  {t.nav[to]}
                </Link>
              </li>
            ))}
            <li className="shrink-0">
              <Link to="/vagas" activeProps={{ className: "text-primary" }} className={navLinkClass}>
                {x.labels["/vagas"]}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-2">
          <LanguageSwitcher className="hidden min-[400px]:inline-flex" />

          {/* CTA compacto: ícone + texto em telas largas, só ícone nas demais */}
          <Link
            to="/contato"
            title={t.common.talkToSpecialist}
            aria-label={t.common.talkToSpecialist}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full btn-primary shadow-soft hover:shadow-glow 2xl:flex 2xl:h-auto 2xl:w-auto 2xl:items-center 2xl:gap-2 2xl:px-4 2xl:py-2 2xl:text-[0.8rem] 2xl:font-semibold"
          >
            <Headset className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap 2xl:inline">{t.common.talkToSpecialist}</span>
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
                  <li>
                    <Link to="/" onClick={() => setOpen(false)} className="flex min-h-13 items-center justify-between border-b border-border py-3 text-lg font-semibold text-foreground transition-colors hover:text-primary">
                      {t.common.home}
                      <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                  {menuGroups.map((g) => {
                    const isOpen = mobileGroup === g.key;
                    return (
                      <li key={g.key} className="border-b border-border">
                        <button
                          type="button"
                          onClick={() => setMobileGroup(isOpen ? null : g.key)}
                          aria-expanded={isOpen}
                          className="flex min-h-13 w-full items-center justify-between py-3 text-left text-lg font-semibold text-foreground transition-colors hover:text-primary"
                        >
                          {x.menu[g.key]}
                          <ChevronDown className={cn("h-4 w-4 text-primary transition-transform duration-300", isOpen && "rotate-180")} aria-hidden="true" />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden pb-2 pl-3"
                            >
                              {g.links.map((to) => (
                                <li key={to}>
                                  <Link to={to} onClick={() => setOpen(false)} className="flex min-h-11 items-center py-2 text-base font-medium text-muted-foreground transition-colors hover:text-primary">
                                    {x.labels[to]}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                  {[...directLinks.map((to) => ({ to, label: t.nav[to] })), { to: "/vagas" as const, label: x.labels["/vagas"] }].map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} onClick={() => setOpen(false)} className="flex min-h-13 items-center justify-between border-b border-border py-3 text-lg font-semibold text-foreground transition-colors hover:text-primary">
                        {l.label}
                        <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                      </Link>
                    </li>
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
