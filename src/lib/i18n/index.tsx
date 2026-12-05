import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { pt } from "./pt";
import { en } from "./en";
import { es } from "./es";  
import type { Dict } from "./types";

export type Lang = "pt" | "en" | "es"; 
export type { Dict };

const dicts: Record<Lang, Dict> = { pt, en, es };
const STORAGE_KEY = "datacosmos:lang";

type I18nValue = { lang: Lang; setLang: (lang: Lang) => void; t: Dict };

const I18nContext = createContext<I18nValue>({ lang: "pt", setLang: () => {}, t: dicts.pt });

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Português é sempre o idioma padrão (inclusive no SSR).
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "pt" || saved === "es") setLangState(saved);
    } catch {
      /* localStorage indisponível */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = dicts[lang].htmlLang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignora */
    }
  }, []);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t: dicts[lang] }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

/** Atalho para o dicionário do idioma ativo. */
export function useT(): Dict {
  return useContext(I18nContext).t;
}
