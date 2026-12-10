import { useLang } from "@/components/i18n/LanguageContext";

type Props = {
  open: boolean;
  current: number;
  total: number;
};

export function PdfExportOverlay({ open, current, total }: Props) {
  const { lang } = useLang();
  if (!open) return null;
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <div
      data-pdf-hide
      className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-sm flex items-center justify-center"
      aria-live="polite"
    >
      <div className="bg-card rounded-2xl shadow-pop border border-border/60 px-6 py-5 w-[min(360px,90vw)] text-center">
        <div className="text-sm font-semibold mb-2 text-foreground">
          {lang === "ar" ? "جاري إنشاء ملف PDF…" : "Generating PDF…"}
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-primary transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="text-xs text-muted-foreground">
          {current} / {total} · {pct}%
        </div>
      </div>
    </div>
  );
}
