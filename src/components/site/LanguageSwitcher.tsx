import { Globe } from "lucide-react";
import { useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const options: { value: Lang; short: string }[] = [
  { value: "pt", short: "PT" },
  { value: "en", short: "EN" },
  { value: "es", short: "ES" }
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      <Globe className="mx-1 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
      {options.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => setLang(o.value)}
            aria-pressed={active}
            aria-label={  o.value === "pt"  ? t.common.languagePt : o.value === "en" ? t.common.languageEn : t.common.languageEs}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide transition-colors duration-300",
              active
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            {o.short}
          </button>
        );
      })}
    </div>
  );
}
