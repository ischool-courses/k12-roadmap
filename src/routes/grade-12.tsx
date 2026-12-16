import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g12Module01 from "@/assets/g12-module-01.webp";
import g12Module02 from "@/assets/g12-module-02.webp";
import g12Module03 from "@/assets/g12-module-03.webp";
import g12M2Section01 from "@/assets/g12-m2-section-01.png";
import g12M2Section02 from "@/assets/g12-m2-section-02.png";
import g12M2Section03 from "@/assets/g12-m2-section-03.png";
import g12M2ToolGithub from "@/assets/github-mark.svg";
import g12M2CapstoneDeployment from "@/assets/g12-m2-capstone-github-talabat.webp";
import g12M2CapstoneUber from "@/assets/g12-m2-capstone-talabat-zones.webp";
import { Download } from "lucide-react";
import heroImg from "@/assets/g12-hero.webp";
import g12M2HeroImg from "@/assets/g12-m2-hero-talabat.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import capstone1Img from "@/assets/g12-capstone-1.webp";
import capstone1StaticImg from "@/assets/g4-capstone-1-static.webp";
import capstone2Img from "@/assets/g12-capstone-2.png";
import toolImg1 from "@/assets/g12-tool-python.png";
import toolImg3 from "@/assets/g12-tool-colab.png";
import toolImg2 from "@/assets/g12-tool-pandas-numpy.png";
import iconLesson from "@/assets/icons/lesson.svg";
import iconCodeXml from "@/assets/icons/code-xml.svg";
import iconBrick from "@/assets/icons/brick.svg";
import iconDatabase from "@/assets/icons/database.svg";
import iconController from "@/assets/icons/stadia-controller.svg";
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
import { ModuleTag } from "@/components/ModuleTag";
import { LanguageProvider, useLang } from "@/components/i18n/LanguageContext";
import { Globe, Menu } from "lucide-react";
import { GradeNavDesktopItem, GradeNavMobileItem } from "@/components/GradeNavItem";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/grade-12")({
  head: () => ({
    meta: [
      { title: "Grade 12 — AI Engineering · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 12 AI Engineering journey: analyze real-world data with Python, Pandas and NumPy, then build, evaluate and share machine-learning models.",
      },
      { property: "og:title", content: "Grade 12 — AI Engineering" },
      {
        property: "og:description",
        content:
          "Make Sense of Data Using Python — master core Python, Pandas, NumPy, and Google Colab to turn raw datasets into business intelligence.",
      },
    ],
  }),
  component: Grade12Page,
});

const TECH_SKILLS = [
  {
    id: "python-structures",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Python Data Structures",
    titleAr: "هياكل بيانات {{Python}}",
    body: "Use lists, dictionaries, tuples, and sets to organize and manipulate data efficiently in Python.",
    bodyAr: "استخدم القوائم والقواميس و{{tuples}} والمجموعات لتنظيم البيانات والتلاعب بها بكفاءة في {{Python}}.",
  },
  {
    id: "data-cleansing",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Data Cleansing (Pandas)",
    titleAr: "تنظيف البيانات ({{Pandas}})",
    body: "Use Pandas DataFrames to identify and fix missing values, duplicates, and outliers in real datasets.",
    bodyAr: "استخدم {{DataFrames}} في {{Pandas}} لتحديد وإصلاح القيم المفقودة والتكرارات والقيم الشاذة في مجموعات بيانات حقيقية.",
  },
  {
    id: "statistical-analysis",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Statistical Analysis (NumPy)",
    titleAr: "التحليل الإحصائي ({{NumPy}})",
    body: "Apply descriptive statistics and complex mathematical operations to large datasets using NumPy.",
    bodyAr: "طبّق الإحصاء الوصفي والعمليات الرياضية المعقّدة على مجموعات بيانات كبيرة باستخدام {{NumPy}}.",
  },
  {
    id: "eda",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Exploratory Data Analysis (EDA)",
    titleAr: "التحليل الاستكشافي للبيانات ({{EDA}})",
    body: "Investigate datasets visually and statistically to surface patterns, trends, and actionable insights.",
    bodyAr: "استكشف مجموعات البيانات بصرياً وإحصائياً لاستخراج الأنماط والاتجاهات والرؤى القابلة للتنفيذ.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "business-intelligence",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Business Intelligence",
    titleAr: "ذكاء الأعمال",
    body: "Translate raw data into strategic insights that drive informed business decisions.",
    bodyAr: "حوّل البيانات الخام إلى رؤى استراتيجية توجّه قرارات الأعمال المدروسة.",
  },
  {
    id: "analytical-problem-solving",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Analytical Problem Solving",
    titleAr: "حلّ المشكلات التحليلي",
    body: "Break complex data problems into clear, testable steps and resolve them with structured reasoning.",
    bodyAr: "قسّم مشكلات البيانات المعقّدة إلى خطوات واضحة وقابلة للاختبار وحلّها بمنهجية منظّمة.",
  },
  {
    id: "data-storytelling",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Data Storytelling",
    titleAr: "سرد البيانات",
    body: "Craft compelling narratives around your findings so that any audience can understand and act on them.",
    bodyAr: "اصنع سرديات مقنعة حول النتائج بحيث يفهمها أيّ جمهور ويتصرّف بناءً عليها.",
  },
  {
    id: "professional-networking",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Professional Networking",
    titleAr: "بناء العلاقات المهنية",
    body: "Build a professional footprint on platforms like LinkedIn and connect with the data community.",
    bodyAr: "ابنِ بصمة احترافية على منصّات مثل {{LinkedIn}} وتواصل مع مجتمع البيانات.",
  },
];

const MODULES = [
  {
    id: "g12m1",
    badge: "Module 01 · Python Foundations & Data Gathering",
    badgeAr: "الوحدة 01 · أساسيات {{Python}} وجمع البيانات",
    title: "Python Foundations & Data Gathering",
    titleAr: "أساسيات {{Python}} وجمع البيانات",
    body: "Dive into Google Colab! Master core Python programming, including syntax, loops, and data structures, before learning how to gather primary and secondary data.",
    bodyAr: "اغمس في {{Google Colab}}! أتقن أساسيات برمجة {{Python}}، بما في ذلك الصياغة والحلقات وهياكل البيانات، قبل تعلّم كيفية جمع البيانات الأوّلية والثانوية.",
    skill: "Python & Data Gathering",
    lessons: [],
  },
  {
    id: "g12m2",
    badge: "Module 02 · Pandas, NumPy & Data Cleansing",
    badgeAr: "الوحدة 02 · {{Pandas}} و{{NumPy}} وتنظيف البيانات",
    title: "Pandas, NumPy & Data Cleansing",
    titleAr: "{{Pandas}} و{{NumPy}} وتنظيف البيانات",
    body: "The core of Data Science. Work with real datasets (like Titanic logs) to perform statistical analysis with NumPy and clean messy data using Pandas DataFrames.",
    bodyAr: "جوهر علم البيانات. اعمل مع مجموعات بيانات حقيقية (مثل سجلّات {{Titanic}}) لإجراء تحليل إحصائي باستخدام {{NumPy}} وتنظيف البيانات الفوضوية باستخدام {{Pandas DataFrames}}.",
    skill: "Pandas & NumPy",
    lessons: [],
  },
  {
    id: "g12m3",
    badge: "Module 03 · Visualization & Exploratory Data Analysis",
    badgeAr: "الوحدة 03 · التصوير والتحليل الاستكشافي للبيانات",
    title: "Visualization & Exploratory Data Analysis",
    titleAr: "التصوير والتحليل الاستكشافي للبيانات",
    body: "Transform clean data into visual charts. Apply Exploratory Data Analysis (EDA) techniques to extract meaning from numbers and find actionable business trends.",
    bodyAr: "حوّل البيانات النظيفة إلى مخطّطات بصرية. طبّق تقنيات التحليل الاستكشافي للبيانات ({{EDA}}) لاستخراج المعنى من الأرقام واكتشاف اتجاهات أعمال قابلة للتنفيذ.",
    skill: "Visualization & EDA",
    lessons: [],
  },
];

function Grade12Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade12PageInner />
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

function Grade12PageInner() {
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
        "grade-12-ai-engineering-curriculum.pdf",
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
        <GradePageTitle grade={12} />

        {/* ============================== MODULE 1 ============================== */}
        <section id="module-1">

        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <div className="flex justify-center lg:justify-start mb-2">
                <ModuleTag number={1} name="Data Detectives" nameAr="محقّقو البيانات" lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g12-hero-title-1" as="span" defaultValue={"Make Sense of Data"} valueAr={"افهم البيانات"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g12-hero-title-2" as="span" defaultValue="Using Python" valueAr="باستخدام {{Python}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g12-hero-body"
                as="p"
                defaultValue="Step into the world of Data Science and AI. Using Google Colab and Python, students learn to gather, clean, and manipulate massive datasets. They will use powerful libraries like Pandas and NumPy to transform raw numbers into actionable business intelligence."
                valueAr="ادخل إلى عالم علم البيانات والذكاء الاصطناعي. باستخدام {{Google Colab}} و{{Python}}، يتعلّم الطلاب جمع وتنظيف ومعالجة مجموعات بيانات ضخمة. وسيستخدمون مكتبات قوية مثل {{Pandas}} و{{NumPy}} لتحويل الأرقام الخام إلى ذكاء أعمال قابل للتنفيذ."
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
                    id="g12-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id="g12-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id="g12-hero-stat-2" as="span" defaultValue="Python Data Analysis" valueAr="تحليل البيانات بـ {{Python}}" />
                </span>
              </div>
            </div>

            <div className="relative flex items-start justify-center">
              <div className="relative w-full max-w-[420px] sm:max-w-[520px] mx-auto aspect-[1335/1180]">
                <EditableImage
                  id="g12-hero-image"
                  defaultSrc={heroImg}
                  alt="Grade 12 AI Engineering hero"
                  width={1335}
                  height={1180}
                  className="w-full h-full object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g12-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g12-hero-badge-title"
                    as="div"
                    defaultValue="Ride-Sharing Data Analysis"
                    valueAr="تحليل بيانات مشاركة الرحلات"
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
                <EditableText id="g12-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g12-outcomes-title-2" as="span" defaultValue="One confident data analyst." valueAr="محلّل بيانات واثق واحد." className="block" />
              </h2>
              <EditableText
                id="g12-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills that bridge Python programming, data engineering, and business intelligence."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر بين برمجة {{Python}} وهندسة البيانات وذكاء الأعمال."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g12-outcome-1",
                  title: "Master Python for Data",
                  titleAr: "أتقن {{Python}} للبيانات",
                  body: "Understand core Python syntax, conditional logic, loops, and complex data structures.",
                  bodyAr: "افهم صياغة {{Python}} الأساسية والمنطق الشرطي والحلقات وهياكل البيانات المعقّدة.",
                },
                {
                  icon: iconBrick,
                  id: "g12-outcome-2",
                  title: "Clean & Prepare Data",
                  titleAr: "نظّف وجهّز البيانات",
                  body: "Use Pandas to identify and fix missing values, duplicate entries, and statistical outliers.",
                  bodyAr: "استخدم {{Pandas}} لتحديد وإصلاح القيم المفقودة والتكرارات والقيم الإحصائية الشاذة.",
                },
                {
                  icon: iconDatabase,
                  id: "g12-outcome-3",
                  title: "Perform Statistical Analysis",
                  titleAr: "نفّذ التحليل الإحصائي",
                  body: "Apply descriptive statistics and complex mathematical operations using NumPy.",
                  bodyAr: "طبّق الإحصاء الوصفي والعمليات الرياضية المعقّدة باستخدام {{NumPy}}.",
                },
                {
                  icon: iconController,
                  id: "g12-outcome-4",
                  title: "Extract Business Insights",
                  titleAr: "استخرج رؤى الأعمال",
                  body: "Translate raw data patterns into actionable strategic recommendations and present them professionally.",
                  bodyAr: "حوّل أنماط البيانات الخام إلى توصيات استراتيجية قابلة للتنفيذ وقدّمها باحترافية.",
                },
              ].map(({ icon, id, title, titleAr, body, bodyAr }) => (
                <div
                  key={id}
                  className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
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
                  id="g12-tools-title"
                  as="span"
                  defaultValue="Data Scientist's Tech Stack"
                  valueAr="منظومة أدوات عالم البيانات"
                  className="block"
                />
              </h2>
              <EditableText
                id="g12-tools-body"
                as="p"
                defaultValue="Learn data science through hands-on work with industry-standard tools and frameworks."
                valueAr="تعلّم علم البيانات عبر العمل التطبيقي بأدوات وأطر معيارية في الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
              {[
                {
                  id: "python",
                  image: toolImg1,
                  alt: "Python logo",
                  tint: "bg-primary-soft",
                  title: "Python",
                  titleAr: "{{Python}}",
                  body: "The industry-standard programming language for Artificial Intelligence and Data Science. Students learn core syntax, loops, and data structures to write logic that manipulates large datasets.",
                  bodyAr: "لغة البرمجة المعيارية في الصناعة للذكاء الاصطناعي وعلم البيانات. يتعلّم الطلاب الصياغة الأساسية والحلقات وهياكل البيانات لكتابة منطق يعالج مجموعات بيانات كبيرة.",
                },
                {
                  id: "pandas-numpy",
                  image: toolImg2,
                  alt: "Pandas and NumPy logos",
                  tint: "bg-[#F0F4FF]",
                  title: "Pandas & NumPy Libraries",
                  titleAr: "مكتبتا {{Pandas}} و{{NumPy}}",
                  body: "Powerful Python libraries used by professional data scientists to clean messy data, perform complex mathematical operations, and structure information into DataFrames.",
                  bodyAr: "مكتبتا {{Python}} قويتان يستخدمهما علماء البيانات المحترفون لتنظيف البيانات الفوضوية، وإجراء عمليات رياضية معقّدة، وهيكلة المعلومات في {{DataFrames}}.",
                },
                {
                  id: "colab",
                  image: toolImg3,
                  alt: "Google Colab logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Google Colab",
                  titleAr: "{{Google Colab}}",
                  body: "A professional, cloud-based coding environment hosted by Google. It allows students to write, execute, and share their Python code directly in their web browsers without any complex software setup.",
                  bodyAr: "بيئة برمجة احترافية سحابية تستضيفها {{Google}}. تتيح للطلاب كتابة وتنفيذ ومشاركة كود {{Python}} مباشرة في متصفّحات الويب دون أيّ إعداد برمجي معقّد.",
                },
              ].map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <EditableImage
                      id={`g12-tool-${t.id}-img`}
                      defaultSrc={t.image}
                      alt={t.alt}
                      loading="lazy"
                      width={768}
                      height={512}
                      className="max-h-[72%] max-w-[63%] object-scale-down"
                    />
                  </div>
                  <div className="px-2 pb-2 text-center">
                    <EditableText
                      id={`g12-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g12-tool-${t.id}-body`}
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
                <EditableText id="g12-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g12-path-title-2" as="span" defaultValue="A real-world data analysis project at the end." valueAr="مشروع تحليل بيانات حقيقي في النهاية." className="block" />
              </h2>
              <EditableText
                id="g12-path-body"
                as="p"
                defaultValue="From your first Python script in Google Colab to a fully analyzed ride-sharing dataset with actionable business insights."
                valueAr="من أوّل سكربت {{Python}} لك في {{Google Colab}} إلى مجموعة بيانات مشاركة رحلات محلّلة بالكامل مع رؤى أعمال قابلة للتنفيذ."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={MODULES} images={[g12Module01, g12Module02, g12Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g12-skills-title"
                as="h2"
                defaultValue="More than just code."
                valueAr="أكثر من مجرّد كود."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g12-skills-body"
                as="p"
                defaultValue="Every Grade 12 graduate leaves with applied data analysis skills, Python fluency, and the business storytelling chops to turn datasets into decisions."
                valueAr="كلّ خرّيج صفّ ثاني عشر يغادر بمهارات تطبيقية في تحليل البيانات، وطلاقة في {{Python}}، ومهارات سرد أعمال لتحويل البيانات إلى قرارات."
                className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
              />
            </div>

            <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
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
                      id={`g12-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g12-skill-${s.id}-body`}
                      as="p"
                      defaultValue={s.body}
                      valueAr={s.bodyAr}
                      className="text-sm text-muted-foreground leading-relaxed"
                    />
                  </div>
                ))}
              </div>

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
                      id={`g12-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g12-softskill-${s.id}-body`}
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
                <EditableText id="g12-capstone-title-1" as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id="g12-capstone-title-2" as="span" defaultValue="Ride-Sharing Data Analysis." valueAr="تحليل بيانات مشاركة الرحلات." className="block text-primary" />
              </h2>
              <EditableText
                id="g12-capstone-body"
                as="p"
                defaultValue="By the end of this course, every student analyzes a real-world dataset and publishes a professional data story powered by Python, Pandas, and NumPy."
                valueAr="بنهاية الكورس، يحلّل كلّ طالب مجموعة بيانات من العالم الحقيقي وينشر قصّة بيانات احترافية مدعومة بـ {{Python}} و{{Pandas}} و{{NumPy}}."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Ride-Sharing Data Analysis",
                  titleAr: "تحليل بيانات مشاركة الرحلات",
                  intro: "Step into the role of a Data Analyst. Students analyze a massive dataset of ride-sharing trips to find peak hours and active days, ultimately extracting actionable business insights to optimize driver efficiency.",
                  introAr: "اخطُ في دور محلّل البيانات. يحلّل الطلاب مجموعة بيانات ضخمة من رحلات مشاركة السيارات للعثور على ساعات الذروة والأيام النشطة، واستخراج رؤى أعمال قابلة للتنفيذ لتحسين كفاءة السائقين.",
                  bullets: [
                    "Data Cleansing: Use Pandas to handle missing values and prepare the ride-sharing dataset for analysis.",
                    "Statistical Analysis: Apply NumPy to surface peak hours, active days, and trip-distance trends.",
                    "Business Insights: Translate findings into actionable recommendations to optimize driver efficiency.",
                  ],
                  bulletsAr: [
                    "تنظيف البيانات: استخدم {{Pandas}} للتعامل مع القيم المفقودة وتجهيز مجموعة بيانات مشاركة الرحلات للتحليل.",
                    "التحليل الإحصائي: طبّق {{NumPy}} لاستخراج ساعات الذروة والأيام النشطة واتجاهات مسافات الرحلات.",
                    "رؤى الأعمال: حوّل النتائج إلى توصيات قابلة للتنفيذ لتحسين كفاءة السائقين.",
                  ],
                  image: capstone1Img,
                  exportImage: capstone1StaticImg,
                  alt: "Ride-sharing data analysis preview",
                },
                {
                  id: "p2",
                  title: "LinkedIn Launch & Pitch",
                  titleAr: "إطلاق {{LinkedIn}} والعرض",
                  intro: "Build a professional footprint. Students structure a compelling narrative around their data findings using Canva and publish their portfolio to LinkedIn.",
                  introAr: "ابنِ بصمة احترافية. يصوغ الطلاب سرديّة مقنعة حول نتائج بياناتهم باستخدام {{Canva}} وينشرون محفظتهم على {{LinkedIn}}.",
                  bullets: [
                    "Data Storytelling: Structure findings into a clear, compelling narrative for any audience.",
                    "Canva Portfolio: Design a professional pitch deck that showcases the analysis journey.",
                    "LinkedIn Launch: Publish your project to LinkedIn and start building a professional network.",
                  ],
                  bulletsAr: [
                    "سرد البيانات: نظّم النتائج في سرديّة واضحة ومقنعة لأيّ جمهور.",
                    "محفظة {{Canva}}: صمّم عرضاً تقديمياً احترافياً يبرز رحلة التحليل.",
                    "إطلاق {{LinkedIn}}: انشر مشروعك على {{LinkedIn}} وابدأ ببناء شبكة علاقات مهنية.",
                  ],
                  image: capstone2Img,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their data analysis on LinkedIn",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g12-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g12-capstone-${p.id}-intro`}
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
                                id={`g12-capstone-${p.id}-b${i}`}
                                as="span"
                                defaultValue={b}
                                valueAr={p.bulletsAr[i]}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                    const isPortrait = p.id === "p1";
                    const ImageBlock = isPortrait ? (
                      <div className="w-full flex items-center justify-center">
                        <img
                          src={p.image}
                          alt={p.alt}
                          width={340}
                          height={735}
                          className="w-full max-w-[420px] sm:max-w-[500px] h-auto object-contain drop-shadow-2xl rounded-2xl"
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          maxWidth: "calc(100% - 64px)",
                          maxHeight: "calc(100% - 64px)",
                        }}
                        className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27]"
                      >
                        <EditableImage
                          id={`g12-capstone-${p.id}-image`}
                          defaultSrc={p.image}
                          exportSrc={p.exportImage}
                          alt={p.alt}
                          loading="lazy"
                          className="!w-full !h-full block object-cover"
                        />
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
        </section>
        {/* ============================== END MODULE 1 ============================== */}

        {/* ============================== MODULE 2 ============================== */}
        <section
          id="module-2"
          className="scroll-mt-24 mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
          style={{
            background:
              "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
          }}
        >

          {/* HERO */}
          <section data-pdf-section="hero-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
              <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
                <div className="text-center lg:text-start pt-3 lg:pt-0">
                  <div className="flex justify-center lg:justify-start mb-2">
                    <ModuleTag number={2} name="Smart Models" nameAr="النماذج الذكية" lang={lang} />
                  </div>
                  <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                    <EditableText id="g12m2-hero-title-1" as="span" defaultValue="Build Smart Models" valueAr="ابنِ نماذج ذكية" className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl" />
                    <EditableText id="g12m2-hero-title-2" as="span" defaultValue="with Machine Learning" valueAr="بالتعلّم الآلي" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </h1>
                  <EditableText
                    id="g12m2-hero-body"
                    as="p"
                    defaultValue="Students advance from data analysis to machine learning. They build regression, classification and clustering models, evaluate them with the right metrics, and choose the best model using evidence. They also explore neural networks, image recognition, pre-trained models and responsible AI, then apply everything to a real-world machine-learning project."
                    valueAr="ينتقل الطلاب من تحليل البيانات إلى التعلّم الآلي. يبنون نماذج الانحدار والتصنيف والتجميع، ويقيّمونها بالمقاييس المناسبة، ويختارون أفضل نموذج بناءً على الأدلة. كما يستكشفون الشبكات العصبية والتعرّف على الصور والنماذج المدرّبة مسبقًا والاستخدام المسؤول للذكاء الاصطناعي، ثم يطبّقون كل ذلك في مشروع تعلّم آلي واقعي."
                    className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
                  />
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                    <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                    <span className="flex flex-nowrap items-center gap-0">
                      <EditableText id="g12m2-hero-stat-1" as="span" defaultValue="3 sections · 12 lessons" valueAr="3 أقسام · 12 درساً" />
                      <span aria-hidden>&nbsp;·&nbsp;</span>
                      <EditableText id="g12m2-hero-stat-2" as="span" defaultValue="Machine Learning & Modern AI" valueAr="التعلّم الآلي والذكاء الاصطناعي الحديث" />
                    </span>
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                  <div className="relative inline-block w-full max-w-[240px] sm:max-w-[300px] mx-auto">
                    <EditableImage
                      id="g12m2-hero-image"
                      defaultSrc={g12M2HeroImg}
                      alt="Talabat delivery zones: Elbow Method chart and clustered zone types"
                      width={1400}
                      height={1866}
                      className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                    />
                    <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                      <EditableText
                        id="g12m2-hero-floating-tag"
                        as="div"
                        defaultValue="Talabat Delivery Zones"
                        valueAr="مناطق توصيل طلبات"
                        className="font-semibold text-lg leading-tight"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TOOLS & TECHNOLOGIES */}
          <section data-pdf-section="tools-m2" className="bg-primary-soft/30 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
                  <EditableText id="g12m2-tools-title" as="span" defaultValue="The Tech Stack." valueAr="منظومة التقنيات." className="block" />
                </h2>
                <EditableText id="g12m2-tools-body" as="p" defaultValue="The professional tools data scientists use to build, test and share machine-learning projects." valueAr="الأدوات الاحترافية التي يستخدمها علماء البيانات لبناء مشاريع التعلّم الآلي واختبارها ومشاركتها." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
                {[
                  {
                    id: "python",
                    image: toolImg1,
                    alt: "Python logo",
                    tint: "bg-primary-soft",
                    title: "Python",
                    titleAr: "{{Python}}",
                    body: "The industry-standard language for machine learning. Students use Python to prepare data, then build regression, classification, clustering and neural-network models.",
                    bodyAr: "اللغة المعيارية في الصناعة للتعلّم الآلي. يستخدم الطلاب {{Python}} لتجهيز البيانات، ثم بناء نماذج الانحدار والتصنيف والتجميع والشبكات العصبية.",
                  },
                  {
                    id: "colab",
                    image: toolImg3,
                    alt: "Google Colab logo",
                    tint: "bg-[#FCF9E5]",
                    title: "Google Colab",
                    titleAr: "{{Google Colab}}",
                    body: "A cloud notebook where students train, compare and evaluate their models directly in the browser, with no setup required.",
                    bodyAr: "دفتر سحابي يدرّب فيه الطلاب نماذجهم ويقارنونها ويقيّمونها مباشرة في المتصفّح دون أي إعداد.",
                  },
                  {
                    id: "github",
                    image: g12M2ToolGithub,
                    alt: "GitHub logo",
                    tint: "bg-[#F0F4FF]",
                    title: "GitHub",
                    titleAr: "{{GitHub}}",
                    body: "The professional platform where students publish their machine-learning project in an organized repository with a clear README to share with others.",
                    bodyAr: "المنصّة الاحترافية التي ينشر عليها الطلاب مشروع التعلّم الآلي في مستودع منظّم مع ملف {{README}} واضح لمشاركته مع الآخرين.",
                  },
                ].map((t) => (
                  <div
                    key={t.id}
                    className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                      <EditableImage
                        id={`g12m2-tool-${t.id}-img`}
                        defaultSrc={t.image}
                        alt={t.alt}
                        loading="lazy"
                        width={768}
                        height={512}
                        className="max-h-[72%] max-w-[63%] object-scale-down"
                      />
                    </div>
                    <div className="px-2 pb-2 text-center">
                      <EditableText id={`g12m2-tool-${t.id}-title`} as="h3" defaultValue={t.title} valueAr={t.titleAr} className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground" />
                      <EditableText id={`g12m2-tool-${t.id}-body`} as="p" defaultValue={t.body} valueAr={t.bodyAr} className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* LEARNING OUTCOMES */}
          <section data-pdf-section="outcomes-m2" style={{ backgroundColor: "#E6F3FA" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
                  <EditableText id="g12m2-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                  <EditableText id="g12m2-outcomes-title-2" as="span" defaultValue="One ML Engineer." valueAr="مهندس تعلّم آلي واحد." className="block" />
                </h2>
                <EditableText id="g12m2-outcomes-body" as="p" defaultValue="Real, transferable skills, from your first model to evidence-based business recommendations." valueAr="مهارات حقيقية وقابلة للنقل، من أول نموذج إلى توصيات أعمال قائمة على الأدلة." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                {[
                  { icon: iconCodeXml, id: "g12m2-outcome-1", title: "Build Predictive Models", titleAr: "ابنِ نماذج تنبّؤية", body: "Predict numbers and categories with Linear Regression, Logistic Regression, kNN, Decision Trees and Random Forests.", bodyAr: "تنبّأ بالأرقام والفئات باستخدام الانحدار الخطي والانحدار اللوجستي و{{kNN}} وأشجار القرار والغابات العشوائية." },
                  { icon: iconBrick, id: "g12m2-outcome-2", title: "Evaluate & Improve Models", titleAr: "قيّم النماذج وحسّنها", body: "Judge models with accuracy, confusion matrices, precision, recall and F1, and fix overfitting with cross-validation.", bodyAr: "قيّم النماذج بالدقة ومصفوفة الالتباس والدقة النوعية والاستدعاء و{{F1}}، وعالج فرط التخصيص بالتحقق المتقاطع." },
                  { icon: iconDatabase, id: "g12m2-outcome-3", title: "Discover Hidden Patterns", titleAr: "اكتشف الأنماط الخفية", body: "Use unsupervised learning and K-Means clustering, with the Elbow Method, to group similar data.", bodyAr: "استخدم التعلّم غير الموجّه والتجميع بـ{{K-Means}} مع طريقة المرفق لتجميع البيانات المتشابهة." },
                  { icon: iconController, id: "g12m2-outcome-4", title: "Explore Modern AI Responsibly", titleAr: "استكشف الذكاء الاصطناعي الحديث بمسؤولية", body: "Build a neural network, use pre-trained image models, and discuss AI limits, bias and privacy.", bodyAr: "ابنِ شبكة عصبية، واستخدم نماذج صور مدرّبة مسبقًا، وناقش حدود الذكاء الاصطناعي والتحيّز والخصوصية." },
                ].map(({ icon, id, title, titleAr, body, bodyAr }) => (
                  <div
                    key={id}
                    className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                  >
                    <div className="mb-5 inline-bg-primary-soft flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                      <img src={icon} alt="" aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <EditableText id={`${id}-title`} as="h3" defaultValue={title} valueAr={titleAr} className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground" />
                    <EditableText id={`${id}-body`} as="p" defaultValue={body} valueAr={bodyAr} className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROADMAP */}
          <section data-pdf-section="roadmap-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16 md:mb-20">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                  <EditableText id="g12m2-path-title-1" as="span" defaultValue="Your Step-by-Step Roadmap." valueAr="خارطة طريقك خطوة بخطوة." className="block" />
                </h2>
                <EditableText id="g12m2-path-body" as="p" defaultValue="From your first machine-learning model to real business recommendations." valueAr="من أول نموذج تعلّم آلي إلى توصيات أعمال حقيقية." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <VerticalRoadmap
                modules={[
                  {
                    id: "g12m2s1",
                    badge: "Section 01 · ML Foundations: Regression & Classification",
                    badgeAr: "القسم 01 · أساسيات التعلّم الآلي: الانحدار والتصنيف",
                    title: "ML Foundations: Regression & Classification",
                    titleAr: "أساسيات التعلّم الآلي: الانحدار والتصنيف",
                    body: "Learn how Machine Learning differs from traditional programming, predict energy use with Linear Regression, classify crops with Logistic Regression and kNN, and prepare data with encoding, scaling and feature engineering.",
                    bodyAr: "تعرّف على اختلاف التعلّم الآلي عن البرمجة التقليدية، وتنبّأ باستهلاك الطاقة بالانحدار الخطي، وصنّف المحاصيل بالانحدار اللوجستي و{{kNN}}، وجهّز البيانات بالترميز والتحجيم وهندسة الميزات.",
                    skill: "Regression & Classification",
                    lessons: [],
                  },
                  {
                    id: "g12m2s2",
                    badge: "Section 02 · Evaluation, Trees & Clustering",
                    badgeAr: "القسم 02 · التقييم والأشجار والتجميع",
                    title: "Evaluation, Trees & Clustering",
                    titleAr: "التقييم والأشجار والتجميع",
                    body: "Evaluate a fraud detector with confusion matrices, precision, recall and F1, improve models with cross-validation, compare Decision Trees and Random Forests, and discover groups in data with K-Means.",
                    bodyAr: "قيّم كاشف احتيال بمصفوفة الالتباس والدقة النوعية والاستدعاء و{{F1}}، وحسّن النماذج بالتحقق المتقاطع، وقارن أشجار القرار بالغابات العشوائية، واكتشف المجموعات في البيانات بـ{{K-Means}}.",
                    skill: "Evaluation & Clustering",
                    lessons: [],
                  },
                  {
                    id: "g12m2s3",
                    badge: "Section 03 · Neural Networks, Modern AI & Final Project",
                    badgeAr: "القسم 03 · الشبكات العصبية والذكاء الاصطناعي الحديث والمشروع النهائي",
                    title: "Neural Networks, Modern AI & Final Project",
                    titleAr: "الشبكات العصبية والذكاء الاصطناعي الحديث والمشروع النهائي",
                    body: "Build and train your first neural network, explore CNNs, pre-trained models and responsible AI, then complete the Talabat Delivery Zone Intelligence project and publish it on GitHub.",
                    bodyAr: "ابنِ أول شبكة عصبية ودرّبها، واستكشف الشبكات الالتفافية والنماذج المدرّبة مسبقًا والاستخدام المسؤول للذكاء الاصطناعي، ثم أكمل مشروع ذكاء مناطق التوصيل لطلبات وانشره على {{GitHub}}.",
                    skill: "Neural Networks & Final Project",
                    lessons: [],
                  },
                ]}
                images={[g12M2Section01, g12M2Section02, g12M2Section03]}
                hideSubtitle
              />
            </div>
          </section>

          {/* SKILLS GAINED */}
          <section data-pdf-section="skills-m2" style={{ backgroundColor: "#F7FAFF" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <EditableText id="g12m2-skills-title" as="h2" defaultValue="Hard Code. Soft Skills." valueAr="تقنيات صلبة. مهارات ناعمة." className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5" />
                <EditableText id="g12m2-skills-body" as="p" defaultValue="Every graduate leaves able to build, evaluate and explain machine-learning models, and to turn their results into decisions." valueAr="يغادر كل خرّيج قادرًا على بناء نماذج التعلّم الآلي وتقييمها وشرحها، وتحويل نتائجها إلى قرارات." className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto" />
              </div>

              <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات التقنية" : "Technical Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { id: "ml-algos", icon: iconG5Syntax, title: "Regression & Classification", titleAr: "الانحدار والتصنيف", body: "Build Linear Regression, Logistic Regression and kNN models to predict numbers and categories.", bodyAr: "ابنِ نماذج الانحدار الخطي والانحدار اللوجستي و{{kNN}} للتنبّؤ بالأرقام والفئات." },
                    { id: "random-forest", icon: iconG5Game, title: "Decision Trees & Random Forests", titleAr: "أشجار القرار والغابات العشوائية", body: "Train tree-based models, control their depth and read feature importance.", bodyAr: "درّب النماذج القائمة على الأشجار، وتحكّم في عمقها، واقرأ أهمية الميزات." },
                    { id: "feature-eng", icon: iconG5Logic, title: "Clustering with K-Means", titleAr: "التجميع بـ{{K-Means}}", body: "Scale features, choose k with the Elbow Method and interpret the clusters you find.", bodyAr: "حجّم الميزات، واختر عدد المجموعات بطريقة المرفق، وفسّر المجموعات التي تكتشفها." },
                    { id: "colab-github", icon: iconG5Debug, title: "Neural Networks & Transfer Learning", titleAr: "الشبكات العصبية ونقل التعلّم", body: "Train a neural network and use pre-trained image models in Google Colab.", bodyAr: "درّب شبكة عصبية واستخدم نماذج صور مدرّبة مسبقًا في {{Google Colab}}." },
                  ].map((s) => (
                    <div key={s.id} className="bg-primary-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <EditableText id={`g12m2-skill-${s.id}-title`} as="h3" defaultValue={s.title} valueAr={s.titleAr} className="text-lg font-semibold mb-2" />
                      <EditableText id={`g12m2-skill-${s.id}-body`} as="p" defaultValue={s.body} valueAr={s.bodyAr} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  ))}
                </div>

                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { id: "business", icon: iconG5Creative, title: "Business Thinking", titleAr: "التفكير في الأعمال", body: "Turn machine-learning results into clear recommendations a business can act on.", bodyAr: "حوّل نتائج التعلّم الآلي إلى توصيات واضحة يمكن للشركة العمل بها." },
                    { id: "ai-coding", icon: iconG5Resilience, title: "Evidence-Based Choices", titleAr: "اختيارات قائمة على الأدلة", body: "Compare models fairly and choose the best one using metrics, not guesses.", bodyAr: "قارن النماذج بإنصاف واختر أفضلها بناءً على المقاييس لا التخمين." },
                    { id: "model-eval", icon: iconG5Portfolio, title: "Responsible AI", titleAr: "الذكاء الاصطناعي المسؤول", body: "Recognize AI limits, confidence, bias and privacy risks before trusting a model.", bodyAr: "تعرّف على حدود الذكاء الاصطناعي ومستوى ثقته والتحيّز ومخاطر الخصوصية قبل الوثوق بأي نموذج." },
                    { id: "data-decisions", icon: iconG5Pitch, title: "Professional Presentation", titleAr: "العرض الاحترافي", body: "Document your project on GitHub and present your findings confidently with Canva.", bodyAr: "وثّق مشروعك على {{GitHub}} واعرض نتائجك بثقة باستخدام {{Canva}}." },
                  ].map((s) => (
                    <div key={s.id} className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <EditableText id={`g12m2-softskill-${s.id}-title`} as="h3" defaultValue={s.title} valueAr={s.titleAr} className="text-lg font-semibold mb-2" />
                      <EditableText id={`g12m2-softskill-${s.id}-body`} as="p" defaultValue={s.body} valueAr={s.bodyAr} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CAPSTONE FINALE */}
          <section data-pdf-section="capstone-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5">
                  <EditableText id="g12m2-capstone-title-1" as="span" defaultValue="The Final Project." valueAr="المشروع النهائي." className="block" />
                </h2>
                <EditableText id="g12m2-capstone-body" as="p" defaultValue="Showcasing unsupervised machine learning applied to a real delivery business." valueAr="إبراز التعلّم الآلي غير الموجّه مطبّقًا على شركة توصيل حقيقية." className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" />
              </div>

              {(() => {
                const items = [
                  {
                    id: "p1",
                    title: "Talabat Delivery Zone Intelligence",
                    titleAr: "ذكاء مناطق التوصيل لطلبات",
                    intro: "Students use unsupervised machine learning to understand Talabat's delivery zones. They prepare and scale the zone data, apply K-Means clustering, choose the number of clusters with the Elbow Method, then name each zone type and turn the results into business recommendations.",
                    introAr: "يستخدم الطلاب التعلّم الآلي غير الموجّه لفهم مناطق التوصيل لدى طلبات. يجهّزون بيانات المناطق ويحجّمونها، ويطبّقون التجميع بـ{{K-Means}}، ويختارون عدد المجموعات بطريقة المرفق، ثم يسمّون كل نوع من المناطق ويحوّلون النتائج إلى توصيات أعمال.",
                    image: g12M2CapstoneUber,
                    alt: "Talabat delivery zone clustering preview",
                  },
                  {
                    id: "p2",
                    title: "Publish on GitHub & Present",
                    titleAr: "النشر على {{GitHub}} والعرض",
                    intro: "Students create a professional GitHub repository for their project, organize the files and documentation, write a clear README, then present their findings with Canva and share the final project with others.",
                    introAr: "ينشئ الطلاب مستودعًا احترافيًا لمشروعهم على {{GitHub}}، وينظّمون الملفات والتوثيق، ويكتبون ملف {{README}} واضحًا، ثم يعرضون نتائجهم باستخدام {{Canva}} ويشاركون المشروع النهائي مع الآخرين.",
                    image: g12M2CapstoneDeployment,
                    alt: "README of the talabat-delivery-zone-intelligence project repository",
                  },
                ];
                return (
                  <div className="space-y-12 sm:space-y-16">
                    {items.map((p, idx) => {
                      const imageFirst = idx % 2 === 1;
                      const TextBlock = (
                        <div>
                          <EditableText id={`g12m2-capstone-${p.id}-title`} as="h3" defaultValue={p.title} valueAr={p.titleAr} className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4" />
                          <EditableText id={`g12m2-capstone-${p.id}-intro`} as="p" defaultValue={p.intro} valueAr={p.introAr} className="text-muted-foreground leading-relaxed mb-4" />
                        </div>
                      );
                      const ImageBlock = (
                        <div
                          style={{ maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 32px)" }}
                          className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27]"
                        >
                          <EditableImage id={`g12m2-capstone-${p.id}-image`} defaultSrc={p.image} alt={p.alt} loading="lazy" className="!w-full !h-full block object-cover" />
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

        </section>
        {/* ============================== END MODULE 2 ============================== */}
      </main>
    </>
  );
}
