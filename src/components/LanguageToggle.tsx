import { Globe } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageContext";

export function LanguageToggle() {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      data-pdf-hide
      aria-label="Toggle language"
      className="lang-toggle inline-flex items-center gap-1.5 min-h-10 rounded-full bg-white text-primary px-3.5 sm:px-4 font-semibold text-sm transition-colors hover:bg-yellow hover:text-foreground"
    >
      <Globe className="w-4 h-4" />
      <span dir={lang === "en" ? "rtl" : "ltr"} style={{ unicodeBidi: "isolate" }}>
        <span className="sm:hidden">{lang === "en" ? "ع" : "EN"}</span>
        <span className="hidden sm:inline">{lang === "en" ? "عربي" : "English"}</span>
      </span>
    </button>
  );
}
