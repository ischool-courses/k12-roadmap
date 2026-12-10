import { useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Download, GitCommitHorizontal, Presentation, Store } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { EditableProvider } from "@/components/editable/EditableContext";
import { EditableText } from "@/components/editable/EditableText";
import { LanguageProvider, renderBiDi, useLang, type Lang } from "@/components/i18n/LanguageContext";
import { exportElementToPdf } from "@/lib/exportPdf";
import { cn } from "@/lib/utils";
import type { Bi, Course, Project, Semester, Skill, Tool } from "@/lib/courses/types";

/* ------------------------------------------------------------------ helpers */

const pick = (b: Bi, lang: Lang): ReactNode => (lang === "ar" ? renderBiDi(b.ar) : b.en);

/** "S1–S4" → "Sessions 1–4" / "الحصص 1–4"; "S3" → "Session 3". */
function sessionSpan(range: string, lang: Lang): ReactNode {
  const nums = range.replace(/S/g, "");
  const many = /[–,-]/.test(nums);
  if (lang === "ar")
    return (
      <>
        {many ? "الحصص" : "الحصّة"}{" "}
        <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
          {nums}
        </span>
      </>
    );
  return `${many ? "Sessions" : "Session"} ${nums}`;
}

const TONE: Record<Project["tone"], { tile: string; ink: string; bar: string }> = {
  blue: { tile: "bg-primary-soft", ink: "text-primary", bar: "bg-primary" },
  orange: { tile: "bg-accent-soft", ink: "text-[#B04A00]", bar: "bg-accent" },
  sky: { tile: "bg-[#E2F8FF]", ink: "text-[#0B6A94]", bar: "bg-[#2BB3E8]" },
};

const GROUP_LABEL: Record<Tool["group"], Bi> = {
  code: { en: "Code & build", ar: "البرمجة والبناء" },
  ai: { en: "AI assistants", ar: "مساعدو الذكاء الاصطناعي" },
  ship: { en: "Test & ship", ar: "الاختبار والإطلاق" },
};

const H2 = "text-[26px] sm:text-[32px] md:text-[42px] font-semibold tracking-tight leading-[1.2] text-foreground";
const WRAP = "max-w-7xl mx-auto px-4 sm:px-6";
const HERO_BG = "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)";

/* --------------------------------------------------------------- the page */

export function CoursePage({ course }: { course: Course }) {
  return (
    <LanguageProvider>
      <EditableProvider>
        <CoursePageInner course={course} />
      </EditableProvider>
    </LanguageProvider>
  );
}

function CoursePageInner({ course }: { course: Course }) {
  const exportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const handleDownloadPdf = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    setProgress({ current: 0, total: 1 });
    try {
      await exportElementToPdf(exportRef.current, course.pdfName, (current, total) =>
        setProgress({ current, total }),
      );
    } catch (err) {
      console.error("PDF export failed", err);
    } finally {
      setExporting(false);
    }
  };

  const [s1, s2] = course.semesters;

  return (
    <>
      <PdfExportOverlay open={exporting} current={progress.current} total={progress.total} />
      <main ref={exportRef} className="relative min-h-screen" style={{ background: HERO_BG }}>
        <SiteHeader />
        <GradePageTitle grade={course.grade} />

        <section id={s1.hash} className="scroll-mt-24">
          <Hero course={course} semester={s1} index={0} onDownload={handleDownloadPdf} exporting={exporting} />
          <Loop course={course} />
          <SessionMap course={course} semester={s1} index={0} />
          <Toolkit semester={s1} />
          <Skills semester={s1} />
          <ShowcaseBlock semester={s1} />
        </section>

        <section
          id={s2.hash}
          data-module-section
          className="scroll-mt-24 border-t border-primary/15"
          style={{ background: HERO_BG }}
        >
          <Hero course={course} semester={s2} index={1} onDownload={handleDownloadPdf} exporting={exporting} />
          <SessionMap course={course} semester={s2} index={1} />
          <Toolkit semester={s2} />
          <Skills semester={s2} />
          <ShowcaseBlock semester={s2} />
          {s2.addOn && <AddOnBlock semester={s2} />}
        </section>
      </main>
    </>
  );
}

/* ------------------------------------------------------------------- hero */

function Hero({
  course,
  semester,
  index,
  onDownload,
  exporting,
}: {
  course: Course;
  semester: Semester;
  index: number;
  onDownload: () => void;
  exporting: boolean;
}) {
  const { lang } = useLang();
  const id = `g${course.grade}-m${index + 1}`;
  return (
    <section data-pdf-section="hero" className={cn(WRAP, "pt-8 sm:pt-12 md:pt-16 pb-16 sm:pb-20 md:pb-24")}>
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-center">
        <div className="text-center lg:text-start">
          <span className="inline-block module-chip rounded-full px-4 py-1 text-sm mb-5">{pick(semester.chip, lang)}</span>
          <h2 className="font-semibold tracking-tight leading-[1.15] mb-6 text-[32px] sm:text-[46px] lg:text-[58px]">
            <EditableText
              id={`${id}-title-1`}
              as="span"
              defaultValue={semester.title[0].en}
              valueAr={semester.title[0].ar}
              className="block"
            />
            <EditableText
              id={`${id}-title-2`}
              as="span"
              defaultValue={semester.title[1].en}
              valueAr={semester.title[1].ar}
              className="block text-primary"
            />
          </h2>
          <EditableText
            id={`${id}-body`}
            as="p"
            defaultValue={semester.body.en}
            valueAr={semester.body.ar}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[60ch] mx-auto lg:mx-0 mb-8"
          />
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-4">
            {index === 0 && (
              <button
                type="button"
                onClick={onDownload}
                disabled={exporting}
                data-pdf-hide
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-bounce shadow-pop disabled:opacity-60"
              >
                <Download className="w-4 h-4" aria-hidden />
                {lang === "ar" ? renderBiDi("تحميل المنهج التفصيلي ({{PDF}})") : "Download Detailed Curriculum (PDF)"}
                {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جارٍ الإنشاء…" : "generating…"}</span>}
              </button>
            )}
            <span className="text-sm font-medium text-muted-foreground">{pick(semester.stats, lang)}</span>
          </div>
        </div>

        <Lineup semester={semester} frame={course.frame} />
      </div>
    </section>
  );
}

function Lineup({ semester, frame }: { semester: Semester; frame: Course["frame"] }) {
  const { lang } = useLang();
  const label =
    frame === "phone"
      ? { en: "The apps you'll ship", ar: "التطبيقات التي ستُطلقها" }
      : { en: "What you'll ship", ar: "ما ستُطلقه" };
  return (
    <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end rounded-3xl bg-card shadow-pop border border-border p-5 sm:p-6">
      <p className="text-base font-semibold text-foreground mb-4 px-1">{pick(label, lang)}</p>
      <ol className="space-y-3">
        {semester.projects.map((p) => {
          const tone = TONE[p.tone];
          const Icon = p.icon;
          return (
            <li key={p.id}>
              <a
                href={`#${semester.hash}-${p.id}`}
                className="group flex items-center gap-4 rounded-2xl p-3 hover:bg-muted transition-colors"
              >
                <span className={cn("grid place-items-center w-12 h-12 rounded-xl shrink-0", tone.tile)}>
                  <Icon className={cn("w-6 h-6", tone.ink)} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-foreground leading-snug" dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    {p.name}
                  </span>
                  <span className="block text-sm text-muted-foreground leading-snug">{pick(p.tagline, lang)}</span>
                  <span className="sm:hidden block text-xs font-semibold text-muted-foreground mt-0.5">{sessionSpan(p.range, lang)}</span>
                </span>
                <span className="hidden sm:block text-xs font-semibold text-muted-foreground whitespace-nowrap">{sessionSpan(p.range, lang)}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------- human-first loop */

function Loop({ course }: { course: Course }) {
  const { lang } = useLang();
  const { loop } = course;
  const weighted = loop.steps.every((s) => typeof s.share === "number");
  const fills = ["bg-primary", "bg-accent", "bg-foreground"];
  const inks = ["text-primary", "text-[#B04A00]", "text-foreground"];

  return (
    <section data-pdf-section="loop" style={{ backgroundColor: "#E6F3FA" }}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <div className="max-w-3xl mb-10 sm:mb-12 text-center lg:text-start mx-auto lg:mx-0">
          <h2 className={cn(H2, "mb-4")}>{pick(loop.title, lang)}</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{pick(loop.body, lang)}</p>
        </div>

        {weighted && (
          <div className="flex h-3 rounded-full overflow-hidden mb-6 gap-1" aria-hidden>
            {loop.steps.map((s, i) => (
              <div key={i} className={cn(fills[i], "first:rounded-s-full last:rounded-e-full")} style={{ flexGrow: s.share }} />
            ))}
          </div>
        )}

        <ol className={cn("grid gap-4 sm:gap-6", weighted ? "md:grid-cols-[4fr_4fr_2fr]" : "md:grid-cols-3")}>
          {loop.steps.map((s, i) => (
            <li key={i} className="relative rounded-2xl bg-card p-6 shadow-soft">
              <span className={cn("block text-3xl font-bold tabular-nums leading-none mb-3", inks[i])}>
                {weighted ? `${s.share}%` : i + 1}
              </span>
              <h3 className="text-lg font-semibold text-foreground mb-2">{pick(s.title, lang)}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{pick(s.body, lang)}</p>
              {i === 0 && (
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <GitCommitHorizontal className="w-4 h-4" aria-hidden />
                  {lang === "ar" ? renderBiDi("ثم نقطة حفظ في {{Git}}") : "Then a Git checkpoint"}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- session map */

function SessionMap({ course, semester, index }: { course: Course; semester: Semester; index: number }) {
  const { lang } = useLang();
  const heading =
    index === 0
      ? { en: "Session by session.", ar: "حصّة بحصّة." }
      : { en: "The second semester, session by session.", ar: "الفصل الثاني، حصّة بحصّة." };
  const sub =
    course.frame === "phone"
      ? { en: "Each app adds new skills on top of the last one.", ar: "كل تطبيق يضيف مهارات جديدة فوق ما سبقه." }
      : { en: "Each project adds new skills on top of the last one.", ar: "كل مشروع يضيف مهارات جديدة فوق ما سبقه." };

  return (
    <section data-pdf-section="roadmap">
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <div className="mb-10 sm:mb-14 text-center lg:text-start">
          <h2 className={cn(H2, "mb-3")}>{pick(heading, lang)}</h2>
          <p className="text-base sm:text-lg text-muted-foreground">{pick(sub, lang)}</p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {semester.projects.map((p) => (
            <ProjectBlock key={p.id} project={p} anchor={`${semester.hash}-${p.id}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectBlock({ project, anchor }: { project: Project; anchor: string }) {
  const { lang } = useLang();
  const tone = TONE[project.tone];
  const Icon = project.icon;
  return (
    <article id={anchor} className="scroll-mt-28 grid lg:grid-cols-[300px_1fr] gap-6 lg:gap-12">
      <header className="lg:sticky lg:top-28 self-start">
        <div className="flex items-center gap-4 mb-4">
          <span className={cn("grid place-items-center w-14 h-14 rounded-2xl shrink-0", tone.tile)}>
            <Icon className={cn("w-7 h-7", tone.ink)} aria-hidden />
          </span>
          <div>
            <h3 className="text-2xl font-semibold text-foreground leading-tight" dir="ltr" style={{ unicodeBidi: "isolate" }}>
              {project.name}
            </h3>
            <p className={cn("text-sm font-semibold", tone.ink)}>{sessionSpan(project.range, lang)}</p>
          </div>
        </div>
        <p className="text-base font-medium text-foreground mb-2">{pick(project.tagline, lang)}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{pick(project.introduces, lang)}</p>
      </header>

      <ol className="rounded-3xl bg-card border border-border divide-y divide-border overflow-hidden">
        {project.sessions.map((s) => (
          <li key={s.n} className="p-5 sm:p-6 grid grid-cols-[auto_1fr] gap-x-4 sm:gap-x-5">
            <span
              className={cn("grid place-items-center w-10 h-10 rounded-full text-sm font-bold tabular-nums", tone.tile, tone.ink)}
              aria-label={lang === "ar" ? `الحصّة ${s.n}` : `Session ${s.n}`}
            >
              {s.n}
            </span>
            <div className="min-w-0">
              <h4 className="text-base sm:text-lg font-semibold text-foreground leading-snug mb-1.5">{pick(s.title, lang)}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {s.focus.map((f, i) => (
                  <span key={i}>
                    {i > 0 && <span aria-hidden> · </span>}
                    {pick(f, lang)}
                  </span>
                ))}
              </p>
              <ul className="flex flex-wrap gap-1.5 mb-3" aria-label={lang === "ar" ? "الأدوات" : "Tools"}>
                {s.tools.map((tool) => (
                  <li
                    key={tool}
                    dir="ltr"
                    className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-2 text-sm text-foreground">
                <CheckCircle2 className={cn("w-4 h-4 mt-0.5 shrink-0", tone.ink)} aria-hidden />
                <span>
                  <span className="font-semibold">{lang === "ar" ? "ما تبنيه: " : "You build: "}</span>
                  {pick(s.output, lang)}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* ---------------------------------------------------------------- tools */

function Toolkit({ semester }: { semester: Semester }) {
  const { lang } = useLang();
  const groups = (["code", "ai", "ship"] as const)
    .map((g) => ({ g, items: semester.tools.filter((t) => t.group === g) }))
    .filter((x) => x.items.length > 0);

  return (
    <section data-pdf-section="tools" className="bg-primary-soft/40">
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <div className="mb-10 sm:mb-12 text-center lg:text-start">
          <h2 className={cn(H2, "mb-3")}>{lang === "ar" ? "الأدوات." : "The toolkit."}</h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {lang === "ar"
              ? "أدوات احترافية يستخدمها المطوّرون اليوم، ومتى يستخدمها الطلاب."
              : "Professional tools developers use today, and when students pick each one up."}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {groups.map(({ g, items }) => (
            <div key={g}>
              <h3 className="text-sm font-semibold text-foreground mb-3 px-1">{pick(GROUP_LABEL[g], lang)}</h3>
              <ul className="space-y-3">
                {items.map((t) => (
                  <li key={t.name} className="rounded-2xl bg-card p-5 shadow-soft">
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <span className="font-semibold text-foreground" dir="ltr" style={{ unicodeBidi: "isolate" }}>
                        {t.name}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">{sessionSpan(t.when, lang)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pick(t.use, lang)}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- skills */

function Skills({ semester }: { semester: Semester }) {
  const { lang } = useLang();
  return (
    <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <h2 className={cn(H2, "mb-10 sm:mb-12 text-center lg:text-start")}>
          {lang === "ar" ? "ما يخرج به الطلاب." : "What students walk away with."}
        </h2>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          <SkillColumn
            title={lang === "ar" ? "المهارات التقنية" : "Technical skills"}
            items={semester.techSkills}
            tile="bg-primary-soft"
            ink="text-primary"
          />
          <SkillColumn
            title={lang === "ar" ? "المهارات الشخصية" : "Soft skills"}
            items={semester.softSkills}
            tile="bg-accent-soft"
            ink="text-[#B04A00]"
          />
        </div>
      </div>
    </section>
  );
}

function SkillColumn({ title, items, tile, ink }: { title: string; items: Skill[]; tile: string; ink: string }) {
  const { lang } = useLang();
  return (
    <div className={cn("rounded-3xl p-6 sm:p-8", tile)}>
      <h3 className={cn("text-xl font-semibold mb-5", ink)}>{title}</h3>
      <ul className="grid sm:grid-cols-2 gap-4">
        {items.map((s, i) => (
          <li key={i} className="rounded-2xl bg-card p-5">
            <p className="font-semibold text-foreground mb-1.5 leading-snug">{pick(s.title, lang)}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{pick(s.body, lang)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------- showcase */

function ShowcaseBlock({ semester }: { semester: Semester }) {
  const { lang } = useLang();
  const sc = semester.showcase;
  return (
    <section data-pdf-section="capstone">
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <div className="rounded-3xl bg-foreground text-white p-8 sm:p-10 md:p-14 grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-10">
          <span className="grid place-items-center w-16 h-16 rounded-2xl bg-accent shrink-0">
            <Presentation className="w-8 h-8 text-white" aria-hidden />
          </span>
          <div>
            <h2 className="text-[24px] sm:text-[30px] md:text-[36px] font-semibold tracking-tight leading-tight mb-4">
              {pick(sc.title, lang)}
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[65ch] mb-6">{pick(sc.body, lang)}</p>
            <ul className="grid md:grid-cols-3 gap-3">
              {sc.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#FFB27A]" aria-hidden />
                  <span>{pick(pt, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- add-on */

function AddOnBlock({ semester }: { semester: Semester }) {
  const { lang } = useLang();
  const a = semester.addOn!;
  return (
    <section data-pdf-section="add-on">
      <div className={cn(WRAP, "pb-16 sm:pb-20 md:pb-24")}>
        <div className="rounded-3xl border-2 border-dashed border-accent/50 bg-accent-soft/40 p-8 sm:p-10">
          <div className="flex items-center gap-4 mb-4">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-accent-soft shrink-0">
              <Store className="w-6 h-6 text-[#B04A00]" aria-hidden />
            </span>
            <h2 className="text-[22px] sm:text-[28px] font-semibold tracking-tight leading-tight text-foreground">
              {pick(a.title, lang)}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[65ch] mb-8">{pick(a.body, lang)}</p>
          <ol className="grid md:grid-cols-3 gap-4 mb-6">
            {a.sessions.map((s) => (
              <li key={s.n} className="rounded-2xl bg-card p-5 shadow-soft">
                <p className="flex items-center gap-3 font-semibold text-foreground mb-2 leading-snug">
                  <span
                    className="grid place-items-center w-8 h-8 rounded-full bg-accent-soft text-[#B04A00] text-sm font-bold shrink-0"
                    aria-label={lang === "ar" ? `الحصّة ${s.n}` : `Session ${s.n}`}
                  >
                    {s.n}
                  </span>
                  <span>{pick(s.title, lang)}</span>
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{pick(s.focus, lang)}</p>
                <p className="flex items-start gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#B04A00]" aria-hidden />
                  <span>{pick(s.output, lang)}</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-[75ch]">{pick(a.note, lang)}</p>
        </div>
      </div>
    </section>
  );
}
