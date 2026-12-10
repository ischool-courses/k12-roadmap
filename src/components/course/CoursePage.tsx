// Grade 8 and Grade 9 course pages.
// The markup deliberately mirrors the hand-written grade pages (see grade-10.tsx)
// so every grade reads as one site: hero, four learning outcomes, tech stack,
// three-step roadmap, skills, graduation project. The only addition is a
// collapsible session-by-session plan under the roadmap, which the PDF export
// always prints open.

import { useRef, useState, type ReactNode } from "react";
import { ChevronDown, Download, GitCommitHorizontal, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { ModuleTag } from "@/components/ModuleTag";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import type { ModuleData } from "@/components/HorizontalRoadmap";
import { EditableProvider } from "@/components/editable/EditableContext";
import { EditableText } from "@/components/editable/EditableText";
import { EditableImage } from "@/components/editable/EditableImage";
import { LanguageProvider, renderBiDi, useLang, type Lang } from "@/components/i18n/LanguageContext";
import { exportElementToPdf } from "@/lib/exportPdf";
import { useIsPdfExporting } from "@/lib/pdfExportState";
import { cn } from "@/lib/utils";
import iconLesson from "@/assets/icons/lesson.svg";
import type { Bi, Course, Project, Semester, Skill } from "@/lib/courses/types";

/* ------------------------------------------------------------------ helpers */

const pick = (b: Bi, lang: Lang): ReactNode => (lang === "ar" ? renderBiDi(b.ar) : b.en);

/** "S1–S4" → "Sessions 1–4" / "الحصص {{1–4}}". */
function sessionSpan(range: string, lang: Lang): string {
  const nums = range.replace(/S/g, "");
  const many = /[–,-]/.test(nums);
  if (lang === "ar") return `${many ? "الحصص" : "الحصّة"} {{${nums}}}`;
  return `${many ? "Sessions" : "Session"} ${nums}`;
}

const H2 = "text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground";
const WRAP = "max-w-7xl mx-auto px-4 sm:px-6";
const HERO_BG = "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)";

/** Centered heading block, as on every grade page. */
function SectionHead({ id, lines, body, accentSecond = false }: { id: string; lines: Bi[]; body: Bi; accentSecond?: boolean }) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <h2 className={H2}>
        {lines.map((l, i) => (
          <EditableText
            key={i}
            id={`${id}-title-${i + 1}`}
            as="span"
            defaultValue={l.en}
            valueAr={l.ar}
            className={cn("block", accentSecond && i === 1 && "text-primary")}
          />
        ))}
      </h2>
      <EditableText
        id={`${id}-body`}
        as="p"
        defaultValue={body.en}
        valueAr={body.ar}
        className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
      />
    </div>
  );
}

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
      await exportElementToPdf(exportRef.current, course.pdfName, (current, total) => setProgress({ current, total }));
    } catch (err) {
      console.error("PDF export failed", err);
    } finally {
      setExporting(false);
    }
  };

  const [s1, s2] = course.semesters;
  const allProjects = [...s1.projects, ...s2.projects];

  return (
    <>
      <PdfExportOverlay open={exporting} current={progress.current} total={progress.total} />
      <main ref={exportRef} className="relative min-h-screen" style={{ background: HERO_BG }}>
        <SiteHeader />
        <GradePageTitle grade={course.grade} />

        <section id={s1.hash}>
          <Hero course={course} sem={s1} index={0} projects={allProjects} onDownload={handleDownloadPdf} exporting={exporting} />
          <Loop course={course} />
          <Outcomes course={course} sem={s1} index={0} />
          <Stack course={course} sem={s1} index={0} />
          <Roadmap course={course} sem={s1} index={0} />
          <Skills course={course} sem={s1} index={0} />
          <Capstone course={course} sem={s1} index={0} projects={allProjects} />
        </section>

        <section
          id={s2.hash}
          data-module-section
          className="scroll-mt-24 mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
          style={{ background: HERO_BG }}
        >
          <Hero course={course} sem={s2} index={1} projects={allProjects} onDownload={handleDownloadPdf} exporting={exporting} />
          <Stack course={course} sem={s2} index={1} />
          <Outcomes course={course} sem={s2} index={1} />
          <Roadmap course={course} sem={s2} index={1} />
          <Skills course={course} sem={s2} index={1} />
          <Capstone course={course} sem={s2} index={1} projects={allProjects} />
        </section>
      </main>
    </>
  );
}

type SectionProps = { course: Course; sem: Semester; index: number };
const key = ({ course, index }: SectionProps) => `g${course.grade}${index ? "m2" : ""}`;
const pdf = (name: string, index: number) => (index ? `${name}-m2` : name);

/* ------------------------------------------------------------------- hero */

function Hero({
  course,
  sem,
  index,
  projects,
  onDownload,
  exporting,
}: SectionProps & { projects: Project[]; onDownload: () => void; exporting: boolean }) {
  const { lang } = useLang();
  const k = key({ course, sem, index });
  const mockProject = sem.heroMock ? projects.find((p) => p.id === sem.heroMock) : undefined;

  return (
    <section data-pdf-section={pdf("hero", index)}>
      <div className={cn(WRAP, "pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28")}>
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-start pt-3 lg:pt-0">
            <div className="flex justify-center lg:justify-start mb-2">
              <ModuleTag number={(index + 1) as 1 | 2} name={sem.moduleName.en} nameAr={sem.moduleName.ar} lang={lang} />
            </div>
            <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
              <EditableText
                id={`${k}-hero-title-1`}
                as="span"
                defaultValue={sem.title[0].en}
                valueAr={sem.title[0].ar}
                className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl"
              />
              <EditableText
                id={`${k}-hero-title-2`}
                as="span"
                defaultValue={sem.title[1].en}
                valueAr={sem.title[1].ar}
                className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]"
              />
            </h1>
            <EditableText
              id={`${k}-hero-body`}
              as="p"
              defaultValue={sem.body.en}
              valueAr={sem.body.ar}
              className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
            />
            {index === 0 && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-5">
                <button
                  type="button"
                  onClick={onDownload}
                  disabled={exporting}
                  data-pdf-hide
                  className="inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-bounce shadow-pop max-w-full disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <EditableText id={`${k}-cta-curriculum`} defaultValue="Download Detailed Curriculum (PDF)" valueAr="تحميل المنهج التفصيلي ({{PDF}})" />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
              <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
              <span className="flex flex-nowrap items-center gap-0">
                <EditableText id={`${k}-hero-stat-1`} as="span" defaultValue={sem.stats[0].en} valueAr={sem.stats[0].ar} />
                <span aria-hidden>&nbsp;·&nbsp;</span>
                <EditableText id={`${k}-hero-stat-2`} as="span" defaultValue={sem.stats[1].en} valueAr={sem.stats[1].ar} />
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative inline-block w-full max-w-sm sm:max-w-lg mx-auto">
              {sem.heroImage ? (
                <EditableImage
                  id={`${k}-hero-image`}
                  defaultSrc={sem.heroImage}
                  alt={sem.heroAlt}
                  width={1280}
                  height={960}
                  className="w-full h-auto max-h-[520px] object-contain rounded-2xl drop-shadow-2xl"
                />
              ) : (
                mockProject && <DeviceMock frame={course.frame} project={mockProject} large />
              )}
              <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3 max-w-[85%]">
                {sem.badge.label && (
                  <EditableText
                    id={`${k}-hero-badge-eyebrow`}
                    as="div"
                    defaultValue={sem.badge.label.en}
                    valueAr={sem.badge.label.ar}
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                )}
                <EditableText
                  id={`${k}-hero-badge-title`}
                  as="div"
                  defaultValue={sem.badge.title.en}
                  valueAr={sem.badge.title.ar}
                  className="font-semibold text-lg leading-tight"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- 40/40/20 method */

function Loop({ course }: { course: Course }) {
  const { lang } = useLang();
  const { loop } = course;
  const k = `g${course.grade}-loop`;
  // Blue for the human base, orange for AI, navy for the human audit.
  const tones = [
    { bar: "bg-primary", ink: "text-primary", tile: "bg-primary-soft" },
    { bar: "bg-accent", ink: "text-accent-ink", tile: "bg-accent-soft" },
    { bar: "bg-foreground", ink: "text-foreground", tile: "bg-muted" },
  ];

  return (
    <section data-pdf-section="loop" className="bg-card">
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <div className="text-center mb-12 sm:mb-14">
          <EditableText
            id={`${k}-eyebrow`}
            as="div"
            defaultValue={loop.eyebrow.en}
            valueAr={loop.eyebrow.ar}
            className="inline-flex items-center rounded-full bg-accent-soft text-accent-ink font-semibold text-sm px-4 py-1.5 mb-5"
          />
          <h2 className={H2}>
            <EditableText id={`${k}-title-1`} as="span" defaultValue={loop.title[0].en} valueAr={loop.title[0].ar} className="block" />
            <EditableText id={`${k}-title-2`} as="span" defaultValue={loop.title[1].en} valueAr={loop.title[1].ar} className="block text-primary" />
          </h2>
          <EditableText
            id={`${k}-body`}
            as="p"
            defaultValue={loop.body.en}
            valueAr={loop.body.ar}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          />
        </div>

        {/* Proportional bar: each segment is that step's share of session time. */}
        <div className="flex gap-1.5 mb-6 sm:mb-8" aria-hidden>
          {loop.steps.map((s, i) => (
            <div key={i} style={{ flexGrow: s.share, flexBasis: 0 }} className="min-w-0">
              <div className={cn("h-3 rounded-full", tones[i].bar)} />
              <div className={cn("mt-2 text-xs sm:text-sm font-semibold truncate", tones[i].ink)}>
                {s.share}% · {pick(s.title, lang)}
              </div>
            </div>
          ))}
        </div>

        <ol className="grid gap-5 sm:gap-6 md:grid-cols-[4fr_4fr_2.6fr]">
          {loop.steps.map((s, i) => (
            <li key={i} className="rounded-3xl border border-border/60 bg-card p-6 sm:p-7 shadow-soft flex flex-col">
              <div className={cn("inline-flex self-start items-baseline rounded-2xl px-4 py-2 mb-5", tones[i].tile)}>
                <span className={cn("text-4xl sm:text-5xl font-bold tabular-nums leading-none", tones[i].ink)}>{s.share}</span>
                <span className={cn("text-xl font-bold ms-0.5", tones[i].ink)}>%</span>
              </div>
              <EditableText
                id={`${k}-step-${i + 1}-title`}
                as="h3"
                defaultValue={s.title.en}
                valueAr={s.title.ar}
                className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground"
              />
              <EditableText
                id={`${k}-step-${i + 1}-body`}
                as="p"
                defaultValue={s.body.en}
                valueAr={s.body.ar}
                className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
              />
              {i === 0 && (
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <GitCommitHorizontal className="w-4 h-4" aria-hidden />
                  {lang === "ar" ? renderBiDi("ثم نقطة حفظ في {{Git}}") : "Then a Git checkpoint"}
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-primary-soft px-5 py-2.5 text-sm sm:text-base font-semibold text-primary text-center">
            <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden />
            <EditableText id={`${k}-rule`} as="span" defaultValue={loop.rule.en} valueAr={loop.rule.ar} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- outcomes */

function Outcomes(props: SectionProps) {
  const { sem, index } = props;
  const k = key(props);
  return (
    <section data-pdf-section={pdf("outcomes", index)} style={{ backgroundColor: "#E6F3FA" }}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <SectionHead id={`${k}-outcomes`} lines={sem.outcomesTitle} body={sem.outcomesBody} />
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {sem.outcomes.map((o, i) => (
            <div
              key={i}
              className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                <img src={o.icon} alt="" aria-hidden="true" className="w-6 h-6" />
              </div>
              <EditableText
                id={`${k}-outcome-${i + 1}-title`}
                as="h3"
                defaultValue={o.title.en}
                valueAr={o.title.ar}
                className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground"
              />
              <EditableText
                id={`${k}-outcome-${i + 1}-body`}
                as="p"
                defaultValue={o.body.en}
                valueAr={o.body.ar}
                className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ stack */

function Stack(props: SectionProps) {
  const { sem, index } = props;
  const k = key(props);
  return (
    <section data-pdf-section={pdf("tools", index)} className={cn("bg-primary-soft/30", index === 1 && "mt-16")}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-24")}>
        <SectionHead id={`${k}-tools`} lines={[sem.stackTitle]} body={sem.stackBody} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {sem.stack.map((t) => (
            <div
              key={t.id}
              className="group rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className={cn("rounded-2xl h-44 sm:h-52 mb-6 flex items-center justify-center gap-5 sm:gap-6 px-6", t.tint)}>
                {t.logos.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={cn(
                      "object-contain",
                      t.logos.length === 1 ? "w-20 h-20" : t.logos.length === 2 ? "w-16 h-16" : t.logos.length === 3 ? "w-12 h-12" : "w-10 h-10",
                    )}
                  />
                ))}
              </div>
              <div className="px-2 pb-2">
                <EditableText
                  id={`${k}-tool-${t.id}-title`}
                  as="h3"
                  defaultValue={t.title.en}
                  valueAr={t.title.ar}
                  className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                />
                <EditableText
                  id={`${k}-tool-${t.id}-body`}
                  as="p"
                  defaultValue={t.body.en}
                  valueAr={t.body.ar}
                  className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- roadmap */

function Roadmap(props: SectionProps) {
  const { course, sem, index } = props;
  const { lang } = useLang();
  const exportingPdf = useIsPdfExporting();
  const [open, setOpen] = useState(false);
  const k = key(props);
  const showPlan = open || exportingPdf;

  const modules: ModuleData[] = sem.projects.map((p) => ({
    id: `${k}-${p.id}`,
    badge: sessionSpan(p.range, "en"),
    badgeAr: sessionSpan(p.range, "ar"),
    title: `${p.name}: ${p.tagline.en}`,
    titleAr: `{{${p.name}}}: ${p.tagline.ar}`,
    body: p.introduces.en,
    bodyAr: p.introduces.ar,
    skill: "",
    lessons: [],
  }));

  const sessionCount = sem.projects.reduce((n, p) => n + p.sessions.length, 0);

  return (
    <section data-pdf-section={pdf("roadmap", index)}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-28")}>
        <SectionHead id={`${k}-path`} lines={sem.roadmapTitle} body={sem.roadmapBody} />
        <VerticalRoadmap modules={modules} images={sem.roadmapImages} />

        <div className="mt-14 sm:mt-20 max-w-5xl mx-auto">
          <div className="flex justify-center" data-pdf-hide>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={showPlan}
              aria-controls={`${k}-session-plan`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-5 py-2.5 text-sm sm:text-base font-semibold text-primary hover:bg-primary-soft transition-colors"
            >
              {lang === "ar"
                ? showPlan
                  ? "إخفاء خطة الحصص"
                  : `عرض خطة الحصص كاملة (${sessionCount})`
                : showPlan
                  ? "Hide the session plan"
                  : `See all ${sessionCount} sessions`}
              <ChevronDown className={cn("w-4 h-4 transition-transform", showPlan && "rotate-180")} aria-hidden />
            </button>
          </div>

          {showPlan && (
            <div id={`${k}-session-plan`} className="mt-10 space-y-10">
              {sem.projects.map((p) => (
                <SessionList key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SessionList({ project }: { project: Project }) {
  const { lang } = useLang();
  const Icon = project.icon;
  return (
    <article>
      <div className="flex items-center gap-3 mb-4">
        <span className="grid place-items-center w-10 h-10 rounded-full bg-primary-soft shrink-0">
          <Icon className="w-5 h-5 text-primary" aria-hidden />
        </span>
        <h3 className="text-lg sm:text-xl font-semibold text-foreground">
          <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
            {project.name}
          </span>
          <span className="text-muted-foreground font-normal"> · {renderBiDi(sessionSpan(project.range, lang))}</span>
        </h3>
      </div>
      <ol className="rounded-3xl border border-border/60 bg-card shadow-soft divide-y divide-border/70 overflow-hidden">
        {project.sessions.map((s) => (
          <li key={s.n} className="p-5 sm:p-6 grid grid-cols-[auto_1fr] gap-x-4">
            <span
              className="grid place-items-center w-9 h-9 rounded-full bg-accent-soft text-accent-ink text-sm font-bold tabular-nums"
              aria-label={lang === "ar" ? `الحصّة ${s.n}` : `Session ${s.n}`}
            >
              {s.n}
            </span>
            <div className="min-w-0">
              <h4 className="text-base font-semibold text-foreground leading-snug mb-1">{pick(s.title, lang)}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                {s.focus.map((f, i) => (
                  <span key={i}>
                    {i > 0 && <span aria-hidden> · </span>}
                    {pick(f, lang)}
                  </span>
                ))}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-1">
                <span className="font-semibold text-foreground">{lang === "ar" ? "الأدوات: " : "Tools: "}</span>
                <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
                  {s.tools.join(", ")}
                </span>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">{lang === "ar" ? "ما تبنيه: " : "You build: "}</span>
                {pick(s.output, lang)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* ----------------------------------------------------------------- skills */

function Skills(props: SectionProps) {
  const { sem, index } = props;
  const { lang } = useLang();
  const k = key(props);
  return (
    <section data-pdf-section={pdf("skills", index)} style={{ backgroundColor: "#F7FAFF" }}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-28")}>
        <SectionHead id={`${k}-skills`} lines={[sem.skillsTitle]} body={sem.skillsBody} />
        <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
          <SkillColumn label={lang === "ar" ? "المهارات التقنية" : "Technical Skills"} items={sem.techSkills} tint="bg-primary-soft" idPrefix={`${k}-skill`} />
          <SkillColumn label={lang === "ar" ? "المهارات الشخصية" : "Soft Skills"} items={sem.softSkills} tint="bg-accent-soft" idPrefix={`${k}-softskill`} />
        </div>
      </div>
    </section>
  );
}

function SkillColumn({ label, items, tint, idPrefix }: { label: string; items: Skill[]; tint: string; idPrefix: string }) {
  return (
    <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
      <div className="flex items-center gap-3">
        <span className="text-foreground font-semibold">{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      {items.map((s, i) => (
        <div key={i} className={cn(tint, "rounded-3xl p-6 sm:p-7 h-full")}>
          <div className="mb-4">
            <img src={s.icon} alt="" className="w-8 h-8" />
          </div>
          <EditableText id={`${idPrefix}-${i + 1}-title`} as="h3" defaultValue={s.title.en} valueAr={s.title.ar} className="text-lg font-semibold mb-2" />
          <EditableText id={`${idPrefix}-${i + 1}-body`} as="p" defaultValue={s.body.en} valueAr={s.body.ar} className="text-sm text-muted-foreground leading-relaxed" />
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- capstone */

function Capstone(props: SectionProps & { projects: Project[] }) {
  const { course, sem, index, projects } = props;
  const k = key(props);
  return (
    <section data-pdf-section={pdf("capstone", index)}>
      <div className={cn(WRAP, "py-16 sm:py-20 md:py-28")}>
        <SectionHead id={`${k}-capstone`} lines={sem.capstoneTitle} body={sem.capstoneBody} accentSecond />
        <div className="space-y-12 sm:space-y-16">
          {sem.capstone.map((p, idx) => {
            const imageFirst = idx % 2 === 1;
            const mock = p.mockProject ? projects.find((x) => x.id === p.mockProject) : undefined;
            const TextBlock = (
              <div>
                <EditableText
                  id={`${k}-capstone-${p.id}-title`}
                  as="h3"
                  defaultValue={p.title.en}
                  valueAr={p.title.ar}
                  className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                />
                <EditableText
                  id={`${k}-capstone-${p.id}-intro`}
                  as="p"
                  defaultValue={p.intro.en}
                  valueAr={p.intro.ar}
                  className="text-muted-foreground leading-relaxed mb-4"
                />
                <ul className="space-y-3">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <span className="mt-2.5 shrink-0 w-1 h-1 rounded-full bg-muted-foreground" />
                      <EditableText id={`${k}-capstone-${p.id}-b${i}`} as="span" defaultValue={b.en} valueAr={b.ar} />
                    </li>
                  ))}
                </ul>
              </div>
            );
            const ImageBlock = (
              <div
                style={{ maxWidth: "calc(100% - 32px)" }}
                className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27] bg-primary-soft flex items-center justify-center"
              >
                {p.image ? (
                  <EditableImage
                    id={`${k}-capstone-${p.id}-image`}
                    defaultSrc={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="!w-full !h-full block object-cover"
                  />
                ) : p.mockProject === "play" ? (
                  <PlayListingMock />
                ) : (
                  mock && <DeviceMock frame={course.frame} project={mock} />
                )}
              </div>
            );
            return (
              <div key={p.id} className="grid gap-[44px] md:gap-[60px] items-center md:grid-cols-2">
                {imageFirst ? (
                  <>
                    <div className="order-2 md:order-1">{ImageBlock}</div>
                    <div className="order-1 md:order-2">{TextBlock}</div>
                  </>
                ) : (
                  <>
                    {TextBlock}
                    {ImageBlock}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- device mockups */
// Drawn in code so each app the course actually builds can be shown, in the
// brand palette, rather than a stock image of some other app.

function AppHeader({ project }: { project: Project }) {
  const { lang } = useLang();
  const Icon = project.icon;
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary shrink-0">
        <Icon className="w-5 h-5 text-white" aria-hidden />
      </span>
      <div className="min-w-0 text-start">
        <div className="text-sm font-bold text-foreground leading-tight" dir="ltr" style={{ unicodeBidi: "isolate" }}>
          {project.name}
        </div>
        <div className="text-[11px] text-muted-foreground leading-tight truncate">{pick(project.tagline, lang)}</div>
      </div>
    </div>
  );
}

function SkeletonCard({ accent = false, wide = false }: { accent?: boolean; wide?: boolean }) {
  return (
    <div className={cn("rounded-xl p-3 space-y-2", accent ? "bg-accent-soft" : "bg-primary-soft")}>
      <div className={cn("h-2 rounded-full", accent ? "bg-accent/60" : "bg-primary/50", wide ? "w-2/3" : "w-1/2")} />
      <div className="h-2 rounded-full bg-foreground/10 w-5/6" />
      <div className="h-2 rounded-full bg-foreground/10 w-3/5" />
    </div>
  );
}

function DeviceMock({ frame, project, large = false }: { frame: Course["frame"]; project: Project; large?: boolean }) {
  if (frame === "phone") {
    return (
      <div
        role="img"
        aria-label={project.name}
        className={cn(
          "mx-auto border-foreground bg-card shadow-pop overflow-hidden flex flex-col",
          large
            ? "w-[250px] sm:w-[270px] h-[500px] sm:h-[540px] border-[7px] rounded-[2.2rem]"
            : "w-[160px] sm:w-[180px] h-[300px] sm:h-[340px] my-4 border-[5px] rounded-[1.6rem]",
        )}
      >
        <div className="h-5 flex justify-center items-end pb-0.5">
          <div className="w-14 h-1.5 rounded-full bg-foreground/80" />
        </div>
        <div className={cn("flex-1 flex flex-col", large ? "p-4 gap-3" : "p-2.5 gap-2")}>
          <AppHeader project={project} />
          <div className="rounded-2xl bg-primary p-4">
            <div className="h-2 w-1/3 rounded-full bg-white/60 mb-3" />
            <div className="h-5 w-2/3 rounded-full bg-white" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <SkeletonCard />
            <SkeletonCard accent />
          </div>
          <SkeletonCard wide />
          {large && <SkeletonCard accent wide />}
          <div className="mt-auto grid grid-cols-4 gap-2 pt-2 border-t border-border">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={cn("h-1.5 rounded-full mx-auto w-6", i === 0 ? "bg-primary" : "bg-foreground/15")} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div role="img" aria-label={project.name} className={cn("mx-auto rounded-2xl bg-card shadow-pop overflow-hidden border border-border", large ? "w-full" : "w-[90%]")}>
      <div className="flex items-center gap-1.5 px-3 py-2 bg-muted border-b border-border">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <div className="ms-3 h-4 flex-1 max-w-[60%] rounded-full bg-card border border-border" />
      </div>
      <div className="p-4 sm:p-5 space-y-3">
        <AppHeader project={project} />
        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-xl bg-primary p-4 min-h-[92px] flex flex-col justify-end">
            <div className="h-2 w-1/3 rounded-full bg-white/60 mb-2" />
            <div className="h-4 w-2/3 rounded-full bg-white" />
          </div>
          <SkeletonCard accent />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard accent />
        </div>
        {large && (
          <div className="grid grid-cols-2 gap-2.5">
            <SkeletonCard wide />
            <SkeletonCard wide />
          </div>
        )}
      </div>
    </div>
  );
}

function PlayListingMock() {
  const { lang } = useLang();
  return (
    <div role="img" aria-label="Google Play listing" className="w-[88%] rounded-2xl bg-card shadow-pop border border-border p-5 sm:p-6 text-start">
      <div className="flex items-center gap-4 mb-4">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary shrink-0 text-white text-xl font-bold">A</span>
        <div className="min-w-0">
          <div className="font-semibold text-foreground">{lang === "ar" ? "تطبيقك" : "Your App"}</div>
          <div className="text-xs text-muted-foreground">iSchool · {lang === "ar" ? "اختبار مغلق" : "Closed testing"}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 mb-4">
        <span className="rounded-full bg-[#01875F] text-white text-sm font-semibold px-6 py-1.5">{lang === "ar" ? "تثبيت" : "Install"}</span>
        <span className="text-xs text-muted-foreground">{lang === "ar" ? "12 مختبِراً · 14 يوماً" : "12 testers · 14 days"}</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn("aspect-[9/16] rounded-lg", i % 2 ? "bg-accent-soft" : "bg-primary-soft")} />
        ))}
      </div>
    </div>
  );
}
