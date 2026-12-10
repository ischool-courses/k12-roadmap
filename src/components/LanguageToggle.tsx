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
      className="inline-flex items-center gap-1.5 text-primary hover:opacity-80 transition-opacity font-semibold text-sm"
    >
      <Globe className="w-4 h-4" />
      <span dir={lang === "en" ? "rtl" : "ltr"} style={{ unicodeBidi: "isolate" }}>
        <span className="sm:hidden">{lang === "en" ? "ع" : "EN"}</span>
        <span className="hidden sm:inline">{lang === "en" ? "عربي" : "English"}</span>
      </span>
    </button>
  );
}
