import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g5Module01 from "@/assets/g5-module-01.svg";
import g5Module02 from "@/assets/g5-module-02.svg";
import g5Module03 from "@/assets/g5-module-03.svg";
import g5M2Section01 from "@/assets/g5-m2-section-01.webp";
import g5M2Section02 from "@/assets/g5-m2-section-02.webp";
import g5M2Section03 from "@/assets/g5-m2-section-03.png";
import {
  Sparkles,
  Download,
  Brain,
  Heart,
  Megaphone,
  ShieldCheck,
  Rocket,
  CircleDot,
  Eye,
  Lightbulb,
  Compass,
  Code2,
  Bug,
  Gamepad2,
  Database,
} from "lucide-react";
import heroImg from "@/assets/g5-hero-v2.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g5-capstone-1.webp";
import fitmeAppStaticImg from "@/assets/g5-capstone-1-static.webp";
import pitchStageImg from "@/assets/g5-capstone-2.jpg";
import g5M2PitchImg from "@/assets/g5-m2-pitch.webp";
import marioPreviewImg from "@/assets/super-mario-preview.webp";
import g5M2MarioHero from "@/assets/g5-m2-mario-hero.webp";
import marioPreviewStaticImg from "@/assets/super-mario-preview-static.webp";
import logoPython from "@/assets/g5-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
import logoMblock from "@/assets/g5-tool-1.webp";
import iconCodeXml from "@/assets/icons/code-xml.svg";
import iconBrick from "@/assets/icons/brick.svg";
import iconDatabase from "@/assets/icons/database.svg";
import iconController from "@/assets/icons/stadia-controller.svg";
import iconBug from "@/assets/icons/bug-report.svg";
import iconG5Syntax from "@/assets/icons/g5-syntax.svg";
import iconG5Game from "@/assets/icons/g5-game.svg";
import iconG5Logic from "@/assets/icons/g5-logic.svg";
import iconG5Debug from "@/assets/icons/g5-debug.svg";
import iconG5Creative from "@/assets/icons/g5-creative.svg";
import iconG5Resilience from "@/assets/icons/g5-resilience.svg";
import iconG5Portfolio from "@/assets/icons/g5-portfolio.svg";
import iconG5Pitch from "@/assets/icons/g5-pitch.svg";
import { EditableProvider } from "@/components/editable/EditableContext";
import { EditableText } from "@/components/editable/EditableText";
import { EditableImage } from "@/components/editable/EditableImage";
import { EditableResizable } from "@/components/editable/EditableResizable";
import { LanguageProvider, useLang } from "@/components/i18n/LanguageContext";
import { Globe, Menu } from "lucide-react";
import { GradeNavDesktopItem, GradeNavMobileItem } from "@/components/GradeNavItem";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/grade-5")({
  head: () => ({
    meta: [
      { title: "Grade 5 — Hello Python · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 5 Python journey: design interactive games in mBlock Python IDE while mastering text-based coding fundamentals.",
      },
      { property: "og:title", content: "Grade 5 — Hello Python" },
      {
        property: "og:description",
        content:
          "From visual blocks to real Python syntax: build interactive games and master algorithmic logic.",
      },
    ],
  }),
  component: Grade5Page,
});

const TECH_SKILLS = [
  {
    id: "syntax",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Python Syntax",
    titleAr: "صياغة {{Python}}",
    body: "Writing clean, accurate text-based code instead of dragging visual blocks.",
    bodyAr: "كتابة شيفرة نصّية نظيفة ودقيقة بدلاً من سحب الكتل المرئية.",
  },
  {
    id: "game",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Game Mechanics",
    titleAr: "ميكانيكا الألعاب",
    body: "Programming player movements, scoring systems, boundaries, and interactive events.",
    bodyAr: "برمجة حركة اللاعب، وأنظمة النقاط، والحدود، والأحداث التفاعلية.",
  },
  {
    id: "logic",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Algorithmic Logic",
    titleAr: "المنطق الخوارزمي",
    body: "Structuring loops, conditionals, and variables to solve complex problems.",
    bodyAr: "هيكلة الحلقات والشروط والمتغيّرات لحلّ المشكلات المعقّدة.",
  },
  {
    id: "debug",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Code Debugging",
    titleAr: "تصحيح الشيفرة",
    body: "Identifying syntax errors and logical bugs to fix broken code independently.",
    bodyAr: "تحديد أخطاء الصياغة والأخطاء المنطقية وإصلاح الشيفرة بشكل مستقل.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "creative",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Creative Design",
    titleAr: "التصميم الإبداعي",
    body: "Designing fun gameplay loops, characters, and engaging user experiences.",
    bodyAr: "تصميم حلقات لعب ممتعة وشخصيّات وتجارب مستخدم جذّابة.",
  },
  {
    id: "resilience",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Resilience & Patience",
    titleAr: "المرونة والصبر",
    body: "Overcoming frustration when code breaks and confidently hunting down solutions.",
    bodyAr: "تجاوز الإحباط عند تعطّل الشيفرة، والبحث بثقة عن الحلول.",
  },
  {
    id: "portfolio",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Digital Portfolio",
    titleAr: "معرض الأعمال الرقمي",
    body: "Documenting projects and sharing achievements with peers using digital boards like Padlet.",
    bodyAr: "توثيق المشاريع ومشاركة الإنجازات مع الزملاء باستخدام لوحات رقمية مثل {{Padlet}}.",
  },
  {
    id: "pitching",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Pitching & Presentation",
    titleAr: "العرض والتقديم",
    body: "Confidently presenting game ideas, walking through design choices, and pitching final projects to an audience.",
    bodyAr: "تقديم أفكار الألعاب بثقة، وشرح القرارات التصميمية، وعرض المشاريع النهائية أمام الجمهور.",
  },
];

const MODULES = [
  {
    id: "g5m1",
    badge: "Module 01 · Foundations of Python Magic",
    badgeAr: "الوحدة 01 · أساسيات سحر {{Python}}",
    title: "Foundations of Python Magic",
    titleAr: "أساسيات سحر {{Python}}",
    body: "Discover the power of text-based coding. Master the mBlock Python IDE, create your first variables, trigger events, and build smart logic systems.",
    bodyAr: "اكتشف قوة البرمجة النصّية. أتقن {{mBlock Python IDE}}، وأنشئ أول متغيّراتك، وشغّل الأحداث، وابنِ أنظمة منطقية ذكية.",
    skill: "Text-Based Coding",
    lessons: [
      { id: "g5l1", title: "Lesson 1 · Getting Started with Python Magic!", titleAr: "الدرس 1 · ابدأ مع سحر {{Python}}!", topics: [], output: "MBLOCK IDE SETUP", outputAr: "إعداد {{mBlock IDE}}" },
      { id: "g5l2", title: "Lesson 2 · Playing with Numbers and Variables!", titleAr: "الدرس 2 · العب بالأرقام والمتغيّرات!", topics: [], output: "DATA TYPES & ARITHMETIC", outputAr: "أنواع البيانات والحساب" },
      { id: "g5l3", title: "Lesson 3 · Python Events: Turning Things On!", titleAr: "الدرس 3 · أحداث {{Python}}: شغّل الأشياء!", topics: [], output: "EVENT-DRIVEN CODE", outputAr: "شيفرة مدفوعة بالأحداث" },
      { id: "g5l4", title: "Lesson 4 · Control Your Smart Home with Python Logic!", titleAr: "الدرس 4 · تحكّم بمنزلك الذكي بمنطق {{Python}}!", topics: [], output: "CONDITIONALS & LOGIC", outputAr: "الشروط والمنطق" },
    ],
  },
  {
    id: "g5m2",
    badge: "Module 02 · Data, Loops & Debugging Detectives",
    badgeAr: "الوحدة 02 · البيانات والحلقات ومحقّقو الأخطاء",
    title: "Data, Loops & Debugging Detectives",
    titleAr: "البيانات والحلقات ومحقّقو الأخطاء",
    body: "Level up your code. Automate actions with loops, store collections of items in lists, write reusable functions, and hunt down bugs like a pro.",
    bodyAr: "ارتقِ بشيفرتك. أتمتة الإجراءات بالحلقات، خزّن العناصر في قوائم، اكتب دوالّ قابلة لإعادة الاستخدام، وطارد الأخطاء كالمحترفين.",
    skill: "Data Handling",
    lessons: [
      { id: "g5l5", title: "Lesson 5 · Loops in Python: Repeating Actions with Power!", titleAr: "الدرس 5 · الحلقات في {{Python}}: كرّر الإجراءات بقوّة!", topics: [], output: "AUTOMATION & LOOPS", outputAr: "الأتمتة والحلقات" },
      { id: "g5l6", title: "Lesson 6 · Detective Python: Hunt the Bugs", titleAr: "الدرس 6 · المحقّق {{Python}}: طارد الأخطاء", topics: [], output: "SYNTAX & DEBUGGING", outputAr: "الصياغة وتصحيح الأخطاء" },
      { id: "g5l7", title: "Lesson 7 · Lists in Python: Managing Inventories", titleAr: "الدرس 7 · القوائم في {{Python}}: إدارة المخزون", topics: [], output: "ARRAYS & LISTS", outputAr: "المصفوفات والقوائم" },
      { id: "g5l8", title: "Lesson 8 · Functions Quest & Clean Code Comments", titleAr: "الدرس 8 · مغامرة الدوالّ وتعليقات الشيفرة النظيفة", topics: [], output: "REUSABLE LOGIC", outputAr: "منطق قابل لإعادة الاستخدام" },
    ],
  },
  {
    id: "g5m3",
    badge: "Module 03 · Advanced Logic & The Final Project",
    badgeAr: "الوحدة 03 · المنطق المتقدّم والمشروع النهائي",
    title: "Advanced Logic & The Final Project",
    titleAr: "المنطق المتقدّم والمشروع النهائي",
    body: "Bring everything together. Pass data through functions, structure complex algorithms, build interactive projects, and present your final game.",
    bodyAr: "اجمع كل شيء معاً. مرّر البيانات عبر الدوالّ، نظّم الخوارزميات المعقّدة، ابنِ مشاريع تفاعلية، واعرض لعبتك النهائية.",
    skill: "Project Ownership",
    lessons: [
      { id: "g5l9", title: "Lesson 9 · Function Inputs & Parameters", titleAr: "الدرس 9 · مدخلات الدوالّ والمعاملات", topics: [], output: "DYNAMIC FUNCTIONS", outputAr: "دوالّ ديناميكية" },
      { id: "g5l10", title: "Lesson 10 · Thinking in Logic & Algorithms", titleAr: "الدرس 10 · التفكير بالمنطق والخوارزميات", topics: [], output: "GAME MECHANICS", outputAr: "ميكانيكا الألعاب" },
      { id: "g5l11", title: "Lesson 11 · Building the Interactive Fall Guys Game", titleAr: "الدرس 11 · بناء لعبة {{Fall Guys}} التفاعلية", topics: [], output: "CAPSTONE PROJECT", outputAr: "مشروع التتويج" },
      { id: "g5l12", title: "Lesson 12 · Coding Stars on Stage!", titleAr: "الدرس 12 · نجوم البرمجة على المسرح!", topics: [], output: "PITCH & PADLET", outputAr: "العرض و{{Padlet}}" },
    ],
  },
];

function Grade5Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade5PageInner />
      </EditableProvider>
    </LanguageProvider>
  );
}

function LanguageToggle() {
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
        <><span className="sm:hidden">{lang === "en" ? "ع" : "EN"}</span><span className="hidden sm:inline">{lang === "en" ? "عربي" : "English"}</span></>
      </span>
    </button>
  );
}

function Grade5PageInner() {
  const exportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const { lang } = useLang();
  const location = useLocation();
  const currentPath = location.pathname;
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const handleDownloadPdf = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    setProgress({ current: 0, total: 1 });
    try {
      await exportElementToPdf(
        exportRef.current,
        "grade-5-python-curriculum.pdf",
        (current, total) => setProgress({ current, total }),
      );
    } catch (err) {
      console.error("PDF export failed", err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <PdfExportOverlay open={exporting} current={progress.current} total={progress.total} />
      <main
        ref={exportRef}
        className="relative min-h-screen"
        style={{
          background:
            "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
        }}
      >
        {/* Top bar */}
        <SiteHeader />
        <GradePageTitle grade={5} />

        <section id="module-1" className="scroll-mt-24">
        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <span className="inline-flex items-center module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4">Module 1 : Python Starters</span>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g5-hero-title-1" as="span" defaultValue={"Design interactive Game"} valueAr={"صمّم ألعاباً تفاعلية"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g5-hero-title-2" as="span" defaultValue="in mBlock Python IDE" valueAr="في {{mBlock Python IDE}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g5-hero-body"
                as="p"
                defaultValue="Transition from visual blocks to real text-based coding. Master Python fundamentals and algorithmic logic by building interactive games."
                valueAr="انتقل من الكتل المرئية إلى البرمجة النصّية الحقيقية. أتقن أساسيات {{Python}} والمنطق الخوارزمي ببناء ألعاب تفاعلية."
                className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
              />
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-5">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={exporting}
                  data-pdf-hide
                  className="inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-bounce shadow-pop max-w-full disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <EditableText
                    id="g5-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id="g5-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id="g5-hero-stat-2" as="span" defaultValue="Project-Based" valueAr="قائم على المشاريع" />
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative inline-block w-full max-w-sm sm:max-w-md mx-auto">
                <EditableImage
                  id="g5-hero-image"
                  defaultSrc={heroImg}
                  alt="Fall Guys Python game"
                  width={1280}
                  height={960}
                  className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g5-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g5-hero-badge-title"
                    as="div"
                    defaultValue="Fall Guys — Python Game"
                    valueAr="{{Fall Guys}} — لعبة {{Python}}"
                    className="font-semibold text-lg leading-tight"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING OUTCOMES */}
        <section data-pdf-section="outcomes" style={{ backgroundColor: "#E6F3FA" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
                <EditableText id="g5-outcomes-title-1" as="span" defaultValue="Five Learning Outcomes." valueAr="خمس نتائج تعلّم." className="block" />
                <EditableText id="g5-outcomes-title-2" as="span" defaultValue="One confident coder." valueAr="مبرمج واحد واثق." className="block" />
              </h2>
              <EditableText
                id="g5-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills you'll use far beyond the classroom."
                valueAr="مهارات حقيقية وقابلة للنقل ستستخدمها بعيداً عن قاعة الدراسة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g5-outcome-1",
                  title: "Step into Text-Based Coding",
                  titleAr: "اخطُ إلى البرمجة النصّية",
                  body: "Transition smoothly from block-based concepts to writing real, industry-standard Python code.",
                  bodyAr: "انتقل بسلاسة من مفاهيم الكتل إلى كتابة شيفرة {{Python}} حقيقية بمعايير الصناعة.",
                },
                {
                  icon: iconBrick,
                  id: "g5-outcome-2",
                  title: "Master Core Fundamentals",
                  titleAr: "أتقن الأساسيات الجوهرية",
                  body: "Understand the building blocks of software, from events and sequences to conditions and loops.",
                  bodyAr: "افهم لبنات البرمجيات — من الأحداث والتسلسلات إلى الشروط والحلقات.",
                },
                {
                  icon: iconDatabase,
                  id: "g5-outcome-3",
                  title: "Store & Manipulate Data",
                  titleAr: "خزّن البيانات وتعامل معها",
                  body: "Work with variables and lists to make dynamic, responsive programs.",
                  bodyAr: "تعامل مع المتغيّرات والقوائم لإنشاء برامج ديناميكية ومتجاوبة.",
                },
                {
                  icon: iconController,
                  id: "g5-outcome-4",
                  title: "Build Interactive Games",
                  titleAr: "ابنِ ألعاباً تفاعلية",
                  body: "Apply your logic to design, code, and play your very own interactive 2D games.",
                  bodyAr: "طبّق منطقك لتصميم وبرمجة ولعب ألعابك الثنائية الأبعاد التفاعلية.",
                },
                {
                  icon: iconBug,
                  id: "g5-outcome-5",
                  title: "Debug Like a Pro",
                  titleAr: "صحّح الأخطاء كالمحترفين",
                  body: "Develop the resilience and critical thinking needed to hunt down bugs, fix syntax errors, and keep code running smoothly.",
                  bodyAr: "طوّر المرونة والتفكير النقدي اللازم لاصطياد الأخطاء، وإصلاح أخطاء الصياغة، وإبقاء الشيفرة تعمل بسلاسة.",
                },
              ].map(({ icon, id, title, titleAr, body, bodyAr }) => (
                <div
                  key={id}
                  className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(20%-1.2rem)]"
                >
                  <div className="mb-5 inline-bg-primary-soft flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                    <img src={icon} alt="" aria-hidden="true" className="w-6 h-6" />
                  </div>
                  <EditableText
                    id={`${id}-title`}
                    as="h3"
                    defaultValue={title}
                    valueAr={titleAr}
                    className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground"
                  />
                  <EditableText
                    id={`${id}-body`}
                    as="p"
                    defaultValue={body}
                    valueAr={bodyAr}
                    className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TOOLS & TECHNOLOGIES */}
        <section data-pdf-section="tools" className="bg-primary-soft/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
                <EditableText
                  id="g5-tools-title"
                  as="span"
                  defaultValue="Industry-Standard Tech Stack"
                  valueAr="منظومة تقنية بمعايير الصناعة"
                  className="block"
                />
              </h2>
              <EditableText
                id="g5-tools-body"
                as="p"
                defaultValue="Learn professional coding skills in a beginner-friendly environment."
                valueAr="تعلّم مهارات البرمجة الاحترافية في بيئة مناسبة للمبتدئين."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
              {[
                {
                  id: "py",
                  logo: logoPython,
                  alt: "Python language logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Python Language",
                  titleAr: "لغة {{Python}}",
                  body: "The world's most popular text-based programming language. Students write real syntax to power their game logic.",
                  bodyAr: "أشهر لغات البرمجة النصّية في العالم. يكتب الطلاب صياغة حقيقية لتشغيل منطق ألعابهم.",
                },
                {
                  id: "mblock",
                  logo: logoMblock,
                  alt: "mBlock IDE logo",
                  tint: "bg-primary-soft",
                  title: "mBlock IDE",
                  titleAr: "{{mBlock IDE}}",
                  body: "A beginner-friendly development environment that bridges the gap between visual thinking and professional Python coding.",
                  bodyAr: "بيئة تطوير ودودة للمبتدئين تجسر الفجوة بين التفكير المرئي وبرمجة {{Python}} الاحترافية.",
                },
              ].map((t) => (
                <div
                  key={t.id}
                  className="group rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <img
                      src={t.logo}
                      alt={t.alt}
                      loading="lazy"
                      width={768}
                      height={512}
                      className="max-h-[72%] max-w-[63%] object-scale-down"
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <EditableText
                      id={`g5-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g5-tool-${t.id}-body`}
                      as="p"
                      defaultValue={t.body}
                      valueAr={t.bodyAr}
                      className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MODULES PATH */}
        <section data-pdf-section="roadmap" className="">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16 md:mb-20">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                <EditableText id="g5-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g5-path-title-2" as="span" defaultValue="A real game at the end." valueAr="لعبة حقيقية في النهاية." className="block" />
              </h2>
              <EditableText
                id="g5-path-body"
                as="p"
                defaultValue="From your first Python script to a fully playable interactive game."
                valueAr="من أوّل سكربت {{Python}} إلى لعبة تفاعلية قابلة للّعب بالكامل."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={MODULES} images={[g5Module01, g5Module02, g5Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g5-skills-title"
                as="h2"
                defaultValue="More than just code."
                valueAr="أكثر من مجرّد شيفرة."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g5-skills-body"
                as="p"
                defaultValue="Every graduate leaves with a balanced toolkit, sharp Python chops and the soft skills to ship real games."
                valueAr="كلّ خرّيج صفّ خامس يغادر بمجموعة مهارات متوازنة، وقدرات قوية في {{Python}}، ومهارات شخصية تؤهّله لإطلاق ألعاب حقيقية."
                className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
              />
            </div>

            <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
              {/* Technical Skills column */}
              <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                <div className="flex items-center gap-3">
                  <span className="text-foreground font-semibold">
                    {lang === "ar" ? "المهارات التقنية" : "Technical Skills"}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                {TECH_SKILLS.map((s) => (
                  <div
                    key={s.id}
                    className="bg-primary-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`g5-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g5-skill-${s.id}-body`}
                      as="p"
                      defaultValue={s.body}
                      valueAr={s.bodyAr}
                      className="text-sm text-muted-foreground leading-relaxed"
                    />
                  </div>
                ))}
              </div>

              {/* Soft Skills column */}
              <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                <div className="flex items-center gap-3">
                  <span className="text-foreground font-semibold">
                    {lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                {SOFT_SKILLS_LIST.map((s) => (
                  <div
                    key={s.id}
                    className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`g5-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g5-softskill-${s.id}-body`}
                      as="p"
                      defaultValue={s.body}
                      valueAr={s.bodyAr}
                      className="text-sm text-muted-foreground leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPSTONE FINALE */}
        <section data-pdf-section="capstone" className="">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5">
                <EditableText id="g5-capstone-title-1" as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id="g5-capstone-title-2" as="span" defaultValue="Fall Guys Game, Coded in Python." valueAr="{{Fall Guys}} بشيفرة {{Python}}." className="block text-primary" />
              </h2>
              <EditableText
                id="g5-capstone-body"
                as="p"
                defaultValue="By the end of this course, every student designs, codes, debugs, and presents their very own Python game. Then they pitch their design process to parents and create their own Padlet Board."
                valueAr="بنهاية الكورس، يصمّم كلّ طالب ويبرمج ويصحّح ويقدّم لعبته الخاصّة بـ {{Python}}. ثم يعرضون رحلة التصميم أمام أولياء الأمور وينشئون لوحة {{Padlet}} خاصّة بهم."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Fall Guys Game",
                  titleAr: "لعبة {{Fall Guys}}",

                  intro: "Bring code to life with a fully playable 2D platformer! Students program the game's core logic featuring:",
                  introAr: "أحيِ الشيفرة بلعبة منصّات ثنائية الأبعاد قابلة للّعب بالكامل! يبرمج الطلاب منطق اللعبة الأساسي، ويشمل:",
                  bullets: [
                    "Player Mechanics: Custom keyboard controls for running and jumping.",
                    "Interactive World: Programmed platforms, dynamic obstacles, and collectible items.",
                    'Game States: Real-time score tracking and custom "Win" screens.',
                  ],
                  bulletsAr: [
                    "ميكانيكا اللاعب: تحكّم مخصّص بلوحة المفاتيح للجري والقفز.",
                    "عالم تفاعلي: منصّات مبرمجة وعقبات ديناميكية وعناصر قابلة للجمع.",
                    'حالات اللعبة: تتبّع النقاط في الوقت الفعلي وشاشات "الفوز" المخصّصة.',
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "Fall Guys Python game preview",
                },
                {
                  id: "p2",
                  title: "Pitch & Padlet Board",
                  titleAr: "العرض ولوحة {{Padlet}}",

                  intro: "Step into the spotlight. Students confidently pitch their game design process to parents and showcase their work using Padlet.",
                  introAr: "اخطُ نحو الأضواء. يقدّم الطلاب بثقة رحلة تصميم لعبتهم أمام أولياء الأمور ويعرضون أعمالهم عبر {{Padlet}}.",
                  bullets: [
                    "Virtual Board: An easy-to-use online tool that lets students post, share, and organize content.",
                    "Multimedia Hub: Upload files, write notes, add pictures, and link to projects all in one centralized place.",
                  ],
                  bulletsAr: [
                    "لوحة افتراضية: أداة سهلة عبر الإنترنت تتيح للطلاب النشر والمشاركة وتنظيم المحتوى.",
                    "مركز وسائط متعدّدة: رفع الملفات وكتابة الملاحظات وإضافة الصور وربط المشاريع في مكان واحد.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their game on stage",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>

                        <EditableText
                          id={`g5-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g5-capstone-${p.id}-intro`}
                          as="p"
                          defaultValue={p.intro}
                          valueAr={p.introAr}
                          className="text-muted-foreground leading-relaxed mb-4"
                        />
                        <ul className="space-y-3">
                          {p.bullets.map((b, i) => (
                            <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                              <span className="mt-2 shrink-0 w-1 h-1 rounded-full bg-muted-foreground" />
                              <EditableText
                                id={`g5-capstone-${p.id}-b${i}`}
                                as="span"
                                defaultValue={b}
                                valueAr={p.bulletsAr[i]}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                    const isGif = p.id === "p1";
                    const ImageBlock = (
                      <div
                        style={{ maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 32px)" }}
                        className={
                          "w-full mx-auto overflow-hidden rounded-3xl " +
                          (isGif
                            ? "aspect-[40/27] bg-primary-soft flex items-center justify-center"
                            : "aspect-[40/27]")
                        }
                      >
                        {isGif ? (
                          <img
                            src={p.image}
                            alt={p.alt}
                            loading="eager"
                            decoding="async"
                            className="w-full h-full object-cover block"
                          />
                        ) : (
                          <EditableImage
                            id={`g5-capstone-${p.id}-image`}
                            defaultSrc={p.image}
                            exportSrc={p.exportImage}
                            alt={p.alt}
                            loading="lazy"
                            className="!w-full !h-full block object-cover"
                          />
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
              );
            })()}
          </div>
        </section>

        {/* WHAT'S NEXT */}
        <section data-pdf-section="whats-next" className="hidden bg-primary-soft/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                <EditableText
                  id="g5-next-title-1"
                  as="span"
                  defaultValue="Level Up!"
                  valueAr="ارتقِ!"
                  className="block"
                />
                <EditableText
                  id="g5-next-title-2"
                  as="span"
                  defaultValue="Smarter Programs, Bigger Ideas"
                  valueAr="برامج أذكى، أفكار أكبر"
                  className="block"
                />
              </h2>
              <EditableText
                id="g5-next-body"
                as="p"
                defaultValue="Where simple scripts evolve into intelligent systems built like real industry developers."
                valueAr="حيث تتطوّر السكربتات البسيطة إلى أنظمة ذكية تُبنى كما يبنيها مطوّرو الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  id: "n1",
                  step: "01",
                  title: "Advanced Data",
                  titleAr: "البيانات المتقدّمة",
                  body: "Use lists, dictionaries, and loops to build significantly smarter programs.",
                  bodyAr: "استخدم القوائم والقواميس والحلقات لبناء برامج أذكى بشكل ملحوظ.",
                },
                {
                  id: "n2",
                  step: "02",
                  title: "Data Manipulation",
                  titleAr: "التعامل مع البيانات",
                  body: "Play with text, dates, and random numbers to make dynamic logic.",
                  bodyAr: "العب بالنصوص والتواريخ والأرقام العشوائية لصنع منطق ديناميكي.",
                },
                {
                  id: "n3",
                  step: "03",
                  title: "Computer Brains",
                  titleAr: "أدمغة الحاسوب",
                  body: "Understand exactly how computers think using binary code and low-level logic.",
                  bodyAr: "افهم بدقّة كيف تفكّر الحواسيب باستخدام الشيفرة الثنائية والمنطق منخفض المستوى.",
                },
                {
                  id: "n4",
                  step: "04",
                  title: "Engineering Mindset",
                  titleAr: "عقلية المهندس",
                  body: "Plan, wireframe, and build software projects step-by-step like real industry developers.",
                  bodyAr: "خطّط وارسم النماذج وابنِ مشاريع البرمجيات خطوة بخطوة كمطوّري الصناعة الحقيقيين.",
                },
              ].map((m, i) => {
                const isBlue = i % 2 === 0;
                const tint = isBlue ? "bg-primary-soft" : "bg-accent-soft";
                const numColor = isBlue ? "text-primary" : "text-accent";
                return (
                  <div
                    key={m.id}
                    className={`rounded-3xl ${tint} p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className={`text-2xl font-semibold mb-5 ${numColor}`}>
                      {m.step}
                    </div>
                    <EditableText
                      id={`g5-next-${m.id}-title`}
                      as="h3"
                      defaultValue={m.title}
                      valueAr={m.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-3 leading-snug text-foreground"
                    />
                    <EditableText
                      id={`g5-next-${m.id}-body`}
                      as="p"
                      defaultValue={m.body}
                      valueAr={m.bodyAr}
                      className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
                    />
                  </div>
                );
              })}
            </div>

            {/* SNEAK PEEK — Next Major Project */}
            <div className="mt-12 sm:mt-16 rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10 shadow-soft">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
                {/* Text column */}
                <div>
                  <EditableText
                    id="g5-sneak-title"
                    as="h3"
                    defaultValue="Super Mario! 2D Platformer Game"
                    valueAr="سوبر ماريو! لعبة منصّات ثنائية الأبعاد"
                    className="text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.3] mb-4 text-primary"
                  />
                  <EditableText
                    id="g5-sneak-body"
                    as="p"
                    defaultValue="Take your Python skills to the next level. Students build a fully scrolling, multi-level platformer inspired by Super Mario, featuring:"
                    valueAr="ارتقِ بمهاراتك في بايثون إلى المستوى التالي. يبني الطلاب لعبة منصّات متعدّدة المستويات بتمرير كامل مستوحاة من سوبر ماريو، وتتضمّن:"
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-5"
                  />
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g5-sneak-bullet-1"
                        as="span"
                        defaultValue="Advanced Physics: Program gravity, jumping arcs, and smooth player movement."
                        valueAr="فيزياء متقدّمة: برمجة الجاذبية وأقواس القفز وحركة اللاعب السلسة."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g5-sneak-bullet-2"
                        as="span"
                        defaultValue="Collision Detection: Code interactions with enemies, mystery blocks, and the ground."
                        valueAr="كشف التصادم: برمجة التفاعلات مع الأعداء وصناديق الغموض والأرض."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g5-sneak-bullet-3"
                        as="span"
                        defaultValue="Dynamic Variables: Build real-time score counters, timers, and coin collection systems."
                        valueAr="متغيّرات ديناميكية: ابنِ عدّادات نقاط وموقّتات وأنظمة جمع عملات في الوقت الفعلي."
                        className="text-muted-foreground"
                      />
                    </li>
                  </ul>
                </div>

                {/* Image column */}
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-primary-soft">
                  <EditableImage
                    id="g5-sneak-image"
                    defaultSrc={marioPreviewImg}
                    exportSrc={marioPreviewStaticImg}
                    alt="Super Mario 2D platformer game preview"
                    className="!w-full !h-full block object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>
        </section>
        <Module2Section />
      </main>
    </>
  );
}

function Module2Section() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const tag = "Module 2 : Super Python";
  const tagAr = "الوحدة 2 : بايثون الخارق";

  const tools = [
    {
      id: "adv-python",
      title: "Advanced Python",
      titleAr: "بايثون المتقدّم",
      body: "Mastering complex data structures like dictionaries, tuples, and sets, along with advanced functions and nested logic.",
      bodyAr: "إتقان هياكل البيانات المعقّدة كالقواميس والصفوف والمجموعات، إلى جانب الدوال المتقدّمة والمنطق المتداخل.",
      tint: "bg-[#FCF9E5]",
      icon: logoPython,
      isImage: true,
    },
    {
      id: "mblock",
      title: "mBlock Python IDE",
      titleAr: "بيئة mBlock لبايثون",
      body: "A beginner-friendly development environment where students write real Python syntax to design, run, and debug their own 2D platformer games.",
      bodyAr: "بيئة تطوير سهلة للمبتدئين يكتب فيها الطلاب صيغة بايثون الحقيقية لتصميم وتشغيل وتصحيح ألعاب المنصّات ثنائية الأبعاد الخاصّة بهم.",
      tint: "bg-primary-soft",
      icon: logoMblock,
      isImage: true,
    },
  ];

  const outcomes = [
    { id: "o1", icon: iconCodeXml, title: "Master Advanced Logic", titleAr: "إتقان المنطق المتقدّم", body: "Write efficient code using nested conditions, nested loops, and functions with return values.", bodyAr: "كتابة شيفرة فعّالة باستخدام الشروط والحلقات المتداخلة والدوال التي تُرجع قيمًا." },
    { id: "o2", icon: iconDatabase, title: "Manage Complex Data", titleAr: "إدارة البيانات المعقّدة", body: "Organize game data using advanced list operations, dictionaries, tuples, and sets.", bodyAr: "تنظيم بيانات اللعبة باستخدام عمليات القوائم المتقدّمة والقواميس والصفوف والمجموعات." },
    { id: "o3", icon: iconBrick, title: "Apply the SDLC", titleAr: "تطبيق دورة حياة تطوير البرمجيات", body: "Understand and implement the Software Development Life Cycle to plan and build software projects systematically.", bodyAr: "فهم وتطبيق دورة حياة تطوير البرمجيات لتخطيط المشاريع وبنائها بشكل منهجي." },
    { id: "o4", icon: iconController, title: "Engineer a 2D Game", titleAr: "هندسة لعبة ثنائية الأبعاد", body: "Combine algorithms, events, and logic to program a fully playable Super Mario-inspired platformer.", bodyAr: "دمج الخوارزميات والأحداث والمنطق لبرمجة لعبة منصّات مستوحاة من ماريو قابلة للعب بالكامل." },
  ];

  const techSkills = [
    { id: "t1", title: "Nested Loops & Logic", titleAr: "الحلقات والمنطق المتداخل", body: "Combine nested conditionals and loops to build sophisticated algorithms.", bodyAr: "دمج الشروط والحلقات المتداخلة لبناء خوارزميات متطوّرة.", icon: iconG5Syntax },
    { id: "t2", title: "Dictionaries & Sets", titleAr: "القواميس والمجموعات", body: "Store and manipulate complex collections of game data efficiently.", bodyAr: "تخزين مجموعات بيانات اللعبة المعقّدة والتعامل معها بكفاءة.", icon: iconDatabase },
    { id: "t3", title: "Functions with Return", titleAr: "الدوال ذات القيم المُرجَعة", body: "Write reusable, modular functions that return values across your code.", bodyAr: "كتابة دوال قابلة لإعادة الاستخدام تُرجع قيمًا عبر شيفرتك.", icon: iconG5Logic },
    { id: "t4", title: "Software Development Life Cycle", titleAr: "دورة حياة تطوير البرمجيات", body: "Plan, build, test, and deploy software like a real industry developer.", bodyAr: "خطّط وابنِ واختبر وانشر البرمجيات كمطوّر محترف في الصناعة.", icon: iconG5Debug },
  ];

  const softSkills = [
    { id: "s1", title: "Algorithmic Design", titleAr: "التصميم الخوارزمي", body: "Break complex game mechanics into clear, ordered steps.", bodyAr: "تفكيك آليات اللعبة المعقّدة إلى خطوات واضحة ومرتّبة.", icon: iconG5Creative },
    { id: "s2", title: "Systematic Debugging", titleAr: "التصحيح المنهجي", body: "Hunt down bugs methodically using logic and patience.", bodyAr: "اصطياد الأخطاء بشكل منهجي بالمنطق والصبر.", icon: iconG5Resilience },
    { id: "s3", title: "Project Planning", titleAr: "تخطيط المشاريع", body: "Scope, structure, and ship projects on time using SDLC principles.", bodyAr: "تحديد نطاق المشاريع وهيكلتها وتسليمها في وقتها وفق مبادئ دورة حياة تطوير البرمجيات.", icon: iconG5Portfolio },
    { id: "s4", title: "Confident Presentation", titleAr: "العرض بثقة", body: "Pitch a polished game to an audience with clarity and confidence.", bodyAr: "تقديم لعبة متكاملة أمام الجمهور بوضوح وثقة.", icon: iconG5Pitch },
  ];

  const MODULES_M2 = [
    { id: "g5m2-s1", badge: "Section 01 · The SDLC & Advanced Logic", badgeAr: "القسم 01 · دورة حياة التطوير والمنطق المتقدّم", title: "The SDLC & Advanced Logic", titleAr: "دورة حياة التطوير والمنطق المتقدّم", body: "Kick off with the Software Development Life Cycle! Dive into nested if-statements, Python indentation, and nested loops to build complex algorithms.", bodyAr: "ابدأ بدورة حياة تطوير البرمجيات! اغمس في جمل if المتداخلة، ومحاذاة بايثون، والحلقات المتداخلة لبناء خوارزميات معقّدة.", skill: "The SDLC & Advanced Logic", lessons: [] },
    { id: "g5m2-s2", badge: "Section 02 · Data Structures & Functions", badgeAr: "القسم 02 · هياكل البيانات والدوال", title: "Data Structures & Functions", titleAr: "هياكل البيانات والدوال", body: "Level up your data management! Master advanced list operations, create functions that return values, and explore Dictionaries, Tuples, and Sets.", bodyAr: "ارتقِ بإدارة بياناتك! أتقن عمليات القوائم المتقدّمة، وأنشئ دوالًا تُرجع قيمًا، واستكشف القواميس والصفوف والمجموعات.", skill: "Data Structures & Functions", lessons: [] },
    { id: "g5m2-s3", badge: "Section 03 · The Super Mario Project", badgeAr: "القسم 03 · مشروع سوبر ماريو", title: "The Super Mario Project", titleAr: "مشروع سوبر ماريو", body: "Time to build! Spend the final lessons applying the SDLC to design, code, debug, and present your very own Super Mario game.", bodyAr: "حان وقت البناء! اقضِ الدروس الأخيرة في تطبيق دورة حياة تطوير البرمجيات لتصميم لعبة سوبر ماريو الخاصّة بك وبرمجتها وتصحيحها وتقديمها.", skill: "The Super Mario Project", lessons: [] },
  ];

  const capstones = [
    { id: "c1", title: "Super Mario Python Game", titleAr: "لعبة سوبر ماريو ببايثون", body: "Students apply their advanced Python knowledge to engineer a fully playable 2D platformer. They will program player movement, collision detection, game loops, and scoring systems using pure code.", bodyAr: "يوظّف الطلاب معرفتهم المتقدّمة ببايثون لهندسة لعبة منصّات ثنائية الأبعاد قابلة للعب بالكامل. يبرمجون حركة اللاعب، واكتشاف الاصطدامات، وحلقات اللعبة، وأنظمة التسجيل بالشيفرة فقط.", image: marioPreviewImg, alt: "Super Mario Python game preview", fit: "cover" as const },
    { id: "c2", title: "Pitch & Present", titleAr: "التقديم والعرض", body: "Following the final step of the SDLC, students design a professional presentation to pitch their game mechanics and coding journey to their parents.", bodyAr: "وفق الخطوة الأخيرة من دورة حياة تطوير البرمجيات، يُصمّم الطلاب عرضًا احترافيًا لتقديم آليات لعبتهم ورحلتهم البرمجية أمام أهاليهم.", image: g5M2PitchImg, alt: "Student presenting their Python platformer game on stage", fit: "cover" as const },
  ];

  return (
    <section
      id="module-2"
      className="scroll-mt-24 mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
      style={{
        background:
          "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
      }}
    >
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-start pt-3 lg:pt-0">
            <span className="inline-flex items-center module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4">
              {isAr ? tagAr : tag}
            </span>
            <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[64px] font-semibold leading-[1.2] tracking-tight mb-6">
              <span className="block text-foreground">{t("Build Games", "ابنِ الألعاب")}</span>
              <span className="block text-primary">{t("Using Python", "باستخدام بايثون")}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {t(
                "Take your Python skills to the next level! Students will master advanced programming concepts like nested loops, dictionaries, and returning functions. By applying the Software Development Life Cycle (SDLC), they will engineer their very own Super Mario-style platformer game from scratch.",
                "ارتقِ بمهاراتك في بايثون إلى المستوى التالي! سيتقن الطلاب مفاهيم برمجية متقدّمة كالحلقات المتداخلة والقواميس والدوال ذات القيم المُرجَعة. وبتطبيق دورة حياة تطوير البرمجيات، سيهندسون لعبة منصّات على غرار سوبر ماريو من الصفر.",
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
              <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
              <span>{t("3 sections · 12 lessons · Python Game Development", "3 أقسام · 12 درسًا · تطوير الألعاب ببايثون")}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative inline-block w-full max-w-sm sm:max-w-md mx-auto">
              <img
                src={g5M2MarioHero}
                alt="Super Mario Star Rush Deluxe key art"
                className="w-full h-auto object-contain rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                <div className="font-mono-eyebrow opacity-90 !text-accent-foreground">{t("Final Project", "المشروع النهائي")}</div>
                <div className="font-semibold text-lg leading-tight">{t("Super Mario Game", "لعبة سوبر ماريو")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary-soft/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
              <span className="block">{t("The Tech Stack.", "المنظومة التقنية.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Professional text-based coding and software development methodologies.",
                "برمجة نصّية احترافية ومنهجيات لتطوير البرمجيات.",
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto justify-items-center">
            {tools.map((tl) => (
              <div key={tl.id} className="group w-full max-w-sm rounded-3xl border border-border/60 bg-card p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className={`rounded-2xl ${tl.tint} h-44 mb-6 flex items-center justify-center overflow-hidden`}>
                  <img src={tl.icon as string} alt={tl.title} className="max-h-32 max-w-[80%] object-contain" />
                </div>
                <div className="px-2 pb-2 text-center">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground">{isAr ? tl.titleAr : tl.title}</h3>
                  <p className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed">{isAr ? tl.bodyAr : tl.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "#E6F3FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
              <span className="block">{t("Four Learning Outcomes.", "أربع مخرجات تعلّم.")}</span>
              <span className="block text-primary">{t("One Python Pro.", "محترف بايثون واحد.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Real, transferable skills bridging software engineering and game design.",
                "مهارات حقيقية قابلة للتحويل تربط بين هندسة البرمجيات وتصميم الألعاب.",
              )}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
            {outcomes.map((o) => (
              <div key={o.id} className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                  <img src={o.icon} alt="" className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground">{isAr ? o.titleAr : o.title}</h3>
                <p className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed">{isAr ? o.bodyAr : o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-pdf-section="roadmap" className="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
              <span className="block">{t("Your Step-by-Step Roadmap.", "خارطة الطريق خطوة بخطوة.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "From advanced data structures to a fully playable Python game.",
                "من هياكل البيانات المتقدّمة إلى لعبة بايثون قابلة للعب بالكامل.",
              )}
            </p>
          </div>

          <VerticalRoadmap modules={MODULES_M2} images={[g5M2Section01, g5M2Section02, g5M2Section03]} hideSubtitle />
        </div>
      </section>

      <section style={{ backgroundColor: "#F7FAFF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
              <span className="block">{t("More than just Python.", "أكثر من مجرّد بايثون.")}</span>
              <span className="block text-primary">{t("A game developer's toolkit.", "حقيبة أدوات مطوّر الألعاب.")}</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-foreground font-semibold">{isAr ? "المهارات التقنية" : "Technical Skills"}</span>
                <span className="h-px flex-1 bg-border" />
              </div>
              {techSkills.map((s) => (
                <div key={s.id} className="bg-primary-soft rounded-3xl p-6 sm:p-7">
                  <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                  <h3 className="text-lg font-semibold mb-2">{isAr ? s.titleAr : s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{isAr ? s.bodyAr : s.body}</p>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-foreground font-semibold">{isAr ? "المهارات الشخصية" : "Soft Skills"}</span>
                <span className="h-px flex-1 bg-border" />
              </div>
              {softSkills.map((s) => (
                <div key={s.id} className="bg-accent-soft rounded-3xl p-6 sm:p-7">
                  <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                  <h3 className="text-lg font-semibold mb-2">{isAr ? s.titleAr : s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{isAr ? s.bodyAr : s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-pdf-section="capstone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
              <span className="block">{t("The Final Project.", "المشروع النهائي.")}</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Showcasing advanced Python skills with a live gaming experience.",
                "استعراض مهارات بايثون المتقدّمة عبر تجربة ألعاب حيّة.",
              )}
            </p>
          </div>
          <div className="space-y-12 sm:space-y-16">
            {capstones.map((c, idx) => {
              const imageFirst = idx % 2 === 1;
              const TextBlock = (
                <div>
                  <h3 className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4">{isAr ? c.titleAr : c.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{isAr ? c.bodyAr : c.body}</p>
                </div>
              );
              const ImageBlock = (
                <div className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27] shadow-lg bg-sky-100">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full block object-cover rounded-3xl"
                  />
                </div>
              );
              return (
                <div key={c.id} className="grid gap-[44px] md:gap-[60px] items-center md:grid-cols-2">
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
    </section>
  );
}

