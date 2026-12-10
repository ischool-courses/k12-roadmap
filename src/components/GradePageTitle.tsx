import { useLang } from "@/components/i18n/LanguageContext";
import { getGrade } from "@/lib/curriculum";

type Props = { grade: number };

export function GradePageTitle({ grade }: Props) {
  const { lang } = useLang();
  const meta = getGrade(grade);
  if (!meta) return null;
  const isAr = lang === "ar";
  const gradeLabel = isAr ? `الصفّ ${grade}` : `Grade ${grade}`;
  const name = isAr ? meta.ar : meta.en;
  return (
    <section
      data-pdf-hide
      aria-label={`${gradeLabel} | ${name}`}
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8"
    >
      <div className="flex items-center justify-center text-center">
        <h1 className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight text-foreground">
          <span className="text-primary">{gradeLabel}</span>
          <span aria-hidden className="text-muted-foreground/60 font-light">|</span>
          <span>{name}</span>
        </h1>
      </div>
    </section>
  );
}
