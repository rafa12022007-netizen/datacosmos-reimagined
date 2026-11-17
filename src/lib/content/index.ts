import { useI18n } from "@/lib/i18n";
import { ptExtra, type Extra } from "./pt";
import { enExtra } from "./en";
import { esExtra } from "./es";

const extras = { pt: ptExtra, en: enExtra, es: esExtra } as const;

/** Conteúdo institucional extenso do idioma ativo. */
export function useExtra(): Extra {
  return extras[useI18n().lang];
}
export type { Extra };
