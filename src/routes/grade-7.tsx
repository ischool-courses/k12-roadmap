import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g7Module01 from "@/assets/g7-module-01.png";
import g7Module02 from "@/assets/g7-module-02.png";
import g7Module03 from "@/assets/g7-module-03.png";
import g7Module2Hero from "@/assets/g7m2-talabat-redesign.webp";
import g7m2Pitch from "@/assets/g7m2-pitch.jpg";
import g7m2Section1 from "@/assets/g7m2-section1.png";
import g7m2Section2 from "@/assets/g7m2-section2.png";
import g7m2Section3 from "@/assets/g7m2-section3.webp";
import { Download } from "lucide-react";
import heroImg from "@/assets/g7-hero-activea.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g7-capstone-activea.webp";
import webAppUiGif from "@/assets/g7m2-talabat-redesign.webp";
import fitmeAppStaticImg from "@/assets/g7-capstone-activea.webp";
import pitchStageImg from "@/assets/g7-capstone-2-behance.png";
import logoPictoblox from "@/assets/g7-tool-1.png";
import logoCanva from "@/assets/g4-tool-2.webp";
import behanceImg from "@/assets/g7-tool-behance.png";
import logoPinterest from "@/assets/logo-pinterest.png";
import aiAssistantsImg from "@/assets/g7-ai-assistants.png";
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
import { LanguageProvider, useLang } from "@/components/i18n/LanguageContext";
import { Globe, Menu } from "lucide-react";
import { GradeNavDesktopItem, GradeNavMobileItem } from "@/components/GradeNavItem";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/grade-7")({
  head: () => ({
    meta: [
      { title: "Grade 7 — App Designer · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 7 App Designer journey: design mobile app UI/UX with Figma and Design Thinking, then design responsive websites using UX laws and usability heuristics.",
      },
      { property: "og:title", content: "Grade 7 — App Designer" },
      {
        property: "og:description",
        content:
          "From user research and wireframes to the Activea fitness app and a Talabat website redesign in Figma.",
      },
    ],
  }),
  component: Grade7Page,
});

const TECH_SKILLS = [
  {
    id: "figma-proto",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Figma & FigJam",
    titleAr: "{{Figma}} و{{FigJam}}",
    body: "Use frames, shapes, text and colors in Figma, and plan ideas together in FigJam.",
    bodyAr: "استخدم الإطارات والأشكال والنصوص والألوان في {{Figma}}، وخطّط للأفكار بشكل جماعي في {{FigJam}}.",
  },
  {
    id: "ui-ux-arch",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Wireframes to High-Fidelity UI",
    titleAr: "من الوايرفريم إلى الواجهات عالية الدقة",
    body: "Turn rough sketches into polished screens with visual hierarchy, spacing and the 8-point grid.",
    bodyAr: "حوّل الرسومات الأولية إلى شاشات مصقولة باستخدام التسلسل البصري والمسافات ونظام {{8-point grid}}.",
  },
  {
    id: "smart-animations",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Prototyping & Smart Animate",
    titleAr: "النماذج التفاعلية و{{Smart Animate}}",
    body: "Link screens into clickable flows and add smooth transitions with Smart Animate.",
    bodyAr: "اربط الشاشات في تدفقات قابلة للنقر، وأضف انتقالات سلسة باستخدام {{Smart Animate}}.",
  },
  {
    id: "responsive",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "UI Design Basics",
    titleAr: "أساسيات تصميم الواجهات",
    body: "Apply the 60–30–10 color rule, contrast, typography, icons and UI kits to real app screens.",
    bodyAr: "طبّق قاعدة الألوان {{60–30–10}} والتباين والخطوط والأيقونات ومجموعات {{UI Kits}} على شاشات تطبيقات حقيقية.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "empathy",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Design Thinking & Empathy",
    titleAr: "التفكير التصميمي والتعاطف",
    body: "Understand users through surveys, personas and journey maps before you design.",
    bodyAr: "افهم المستخدمين من خلال الاستبيانات والشخصيات الافتراضية وخرائط الرحلة قبل أن تبدأ التصميم.",
  },
  {
    id: "storytelling",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Creative Problem Solving",
    titleAr: "حلّ المشكلات بإبداع",
    body: "Generate ideas with How Might We, brainstorming, card sorting and Crazy 4s.",
    bodyAr: "ولّد الأفكار باستخدام {{How Might We}} والعصف الذهني وفرز البطاقات و{{Crazy 4s}}.",
  },
  {
    id: "critique",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Usability Testing & Feedback",
    titleAr: "اختبار قابلية الاستخدام والملاحظات",
    body: "Test prototypes with real users, gather feedback and improve the design.",
    bodyAr: "اختبر النماذج مع مستخدمين حقيقيين، واجمع الملاحظات، وحسّن التصميم.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Case Study Storytelling",
    titleAr: "عرض دراسة الحالة",
    body: "Present your design process as a professional case study and share it on Behance.",
    bodyAr: "اعرض مراحل التصميم كدراسة حالة احترافية وشاركها على {{Behance}}.",
  },
];

const MODULES = [
  {
    id: "g7m1",
    badge: "Module 01 · UI/UX & Design Thinking",
    badgeAr: "الوحدة 01 · {{UI/UX}} والتفكير التصميمي",
    title: "UI/UX & Design Thinking",
    titleAr: "{{UI/UX}} والتفكير التصميمي",
    body: "Learn the difference between UI and UX, compare good and bad design, find inspiration on Pinterest, explore Figma, and use Design Thinking to research users, build personas and journey maps, generate ideas, and sketch your first wireframes.",
    bodyAr: "تعرّف على الفرق بين {{UI}} و{{UX}}، وقارن بين التصميم الجيد والسيئ، واستلهم الأفكار من {{Pinterest}}، واستكشف {{Figma}}، واستخدم التفكير التصميمي لدراسة المستخدمين وبناء الشخصيات الافتراضية وخرائط الرحلة وتوليد الأفكار ورسم أول وايرفريم لك.",
    skill: "Design Thinking",
    lessons: [],
  },
  {
    id: "g7m2",
    badge: "Module 02 · High-Fidelity UI & Prototyping",
    badgeAr: "الوحدة 02 · الواجهات عالية الدقة والنماذج التفاعلية",
    title: "High-Fidelity UI & Prototyping",
    titleAr: "الواجهات عالية الدقة والنماذج التفاعلية",
    body: "Turn wireframes into polished screens with visual hierarchy and the 8-point grid, build clickable prototypes with Smart Animate, apply color and typography rules, and speed up with plugins and UI kits.",
    bodyAr: "حوّل الوايرفريم إلى شاشات مصقولة باستخدام التسلسل البصري ونظام {{8-point grid}}، وابنِ نماذج تفاعلية باستخدام {{Smart Animate}}، وطبّق قواعد الألوان والخطوط، واختصر الوقت بالإضافات ومجموعات {{UI Kits}}.",
    skill: "Visual Design",
    lessons: [],
  },
  {
    id: "g7m3",
    badge: "Module 03 · The Activea App & Case Study",
    badgeAr: "الوحدة 03 · تطبيق {{Activea}} ودراسة الحالة",
    title: "The Activea App & Case Study",
    titleAr: "تطبيق {{Activea}} ودراسة الحالة",
    body: "Design the Activea fitness app: splash and onboarding, sign-in and sign-up with OTP and popups, and the main screens, then turn it into a case study for your Behance portfolio.",
    bodyAr: "صمّم تطبيق اللياقة {{Activea}}: شاشة البداية والتعريف بالتطبيق، وتسجيل الدخول وإنشاء الحساب مع رمز التحقق والنوافذ المنبثقة، والشاشات الرئيسية، ثم حوّله إلى دراسة حالة في ملف أعمالك على {{Behance}}.",
    skill: "Portfolio Launch",
    lessons: [],
  },
];

function Grade7Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade7PageInner />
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

function Grade7PageInner() {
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
        "grade-7-app-designer-curriculum.pdf",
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
        <GradePageTitle grade={7} />

        <section id="module-1">
        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <span className="block module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4 mx-auto lg:mx-0">{lang === "ar" ? "الوحدة 1 : تصميم واجهات وتجربة المستخدم" : "Module 1 : UI/UX Design"}</span>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g7-hero-title-1" as="span" defaultValue={"Design Mobile App UI/UX"} valueAr={"صمّم واجهات تطبيقات الموبايل"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g7-hero-title-2" as="span" defaultValue="Using Figma" valueAr="باستخدام {{Figma}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g7-hero-body"
                as="p"
                defaultValue="Students learn the fundamentals of UI/UX design using Figma and FigJam. They apply the Design Thinking process to understand users, generate ideas and move from wireframes to high-fidelity designs, then build interactive prototypes, test usability, and present their work as a case study for their portfolio."
                valueAr="يتعلم الطلاب أساسيات تصميم واجهات وتجربة المستخدم باستخدام {{Figma}} و{{FigJam}}. يطبّقون مراحل التفكير التصميمي لفهم المستخدمين وتوليد الأفكار والانتقال من الوايرفريم إلى التصاميم عالية الدقة، ثم يبنون نماذج تفاعلية ويختبرون قابلية استخدامها، ويعرضون أعمالهم كدراسة حالة في ملف أعمالهم."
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
                    id="g7-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id="g7-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id="g7-hero-stat-2" as="span" defaultValue="UI/UX Portfolio" valueAr="ملفّ أعمال UI/UX" />
                </span>
              </div>
            </div>

            <div className="relative flex items-start justify-center">
              <div className="relative w-full max-w-[280px] sm:max-w-xs mx-auto aspect-[2/3]">
                <EditableImage
                  id="g7-hero-image"
                  defaultSrc={heroImg}
                  alt="Activea fitness app onboarding screen"
                  width={1024}
                  height={1536}
                  className="w-full h-full object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g7-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g7-hero-badge-title"
                    as="div"
                    defaultValue="Activea Fitness App"
                    valueAr="تطبيق اللياقة Activea"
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
                <EditableText id="g7-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g7-outcomes-title-2" as="span" defaultValue="One confident product designer." valueAr="مصمّم منتجات واثق واحد." className="block" />
              </h2>
              <EditableText
                id="g7-outcomes-body"
                as="p"
                defaultValue="Real design skills, from understanding users to building and testing interactive apps."
                valueAr="مهارات تصميم حقيقية، من فهم المستخدمين إلى بناء التطبيقات التفاعلية واختبارها."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g7-outcome-1",
                  title: "Think Like a UX Designer",
                  titleAr: "فكّر كمصمم تجربة مستخدم",
                  body: "Use Design Thinking to research users, define the problem, and build personas and journey maps.",
                  bodyAr: "استخدم التفكير التصميمي لدراسة المستخدمين وتحديد المشكلة وبناء الشخصيات الافتراضية وخرائط الرحلة.",
                },
                {
                  icon: iconBrick,
                  id: "g7-outcome-2",
                  title: "Wireframe to High-Fidelity",
                  titleAr: "من الوايرفريم إلى التصميم عالي الدقة",
                  body: "Move from sketches and wireframes to polished screens using visual hierarchy, color and typography.",
                  bodyAr: "انتقل من الرسومات والوايرفريم إلى شاشات مصقولة باستخدام التسلسل البصري والألوان والخطوط.",
                },
                {
                  icon: iconDatabase,
                  id: "g7-outcome-3",
                  title: "Prototype & Test",
                  titleAr: "ابنِ النماذج واختبرها",
                  body: "Build interactive Figma prototypes with Smart Animate and run usability tests to improve them.",
                  bodyAr: "ابنِ نماذج تفاعلية في {{Figma}} باستخدام {{Smart Animate}}، وأجرِ اختبارات قابلية الاستخدام لتحسينها.",
                },
                {
                  icon: iconController,
                  id: "g7-outcome-4",
                  title: "Build a Case Study",
                  titleAr: "ابنِ دراسة حالة",
                  body: "Design a complete app and present it as a professional case study in your portfolio.",
                  bodyAr: "صمّم تطبيقًا متكاملًا واعرضه كدراسة حالة احترافية في ملف أعمالك.",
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
                  id="g7-tools-title"
                  as="span"
                  defaultValue="Designer's Tech Stack"
                  valueAr="منظومة أدوات المصمّم"
                  className="block"
                />
              </h2>
              <EditableText
                id="g7-tools-body"
                as="p"
                defaultValue="Learn product design through hands-on work with industry-leading creative tools."
                valueAr="تعلّم تصميم المنتجات عبر العمل التطبيقي بأدوات إبداعية رائدة في الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
              {[
                {
                  id: "figma",
                  image: logoPictoblox,
                  alt: "Figma logo",
                  tint: "bg-primary-soft",
                  title: "Figma & FigJam",
                  titleAr: "{{Figma}} و{{FigJam}}",
                  body: "The industry standard for product design. Students use Figma to go from wireframes to high-fidelity screens and clickable prototypes, and FigJam to plan personas, journey maps and ideas.",
                  bodyAr: "المعيار الصناعي لتصميم المنتجات. يستخدم الطلاب {{Figma}} للانتقال من الوايرفريم إلى الشاشات عالية الدقة والنماذج التفاعلية، و{{FigJam}} للتخطيط للشخصيات الافتراضية وخرائط الرحلة والأفكار.",
                },
                {
                  id: "behance",
                  image: behanceImg,
                  alt: "Behance illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "Behance",
                  titleAr: "{{Behance}}",
                  body: "The world's largest creative network. Students publish the Activea app as a case study that tells the story of their design process.",
                  bodyAr: "أكبر شبكة إبداعية في العالم. ينشر الطلاب تطبيق {{Activea}} كدراسة حالة تروي مراحل عملية التصميم.",
                },
                {
                  id: "canva",
                  image: logoPinterest,
                  alt: "Pinterest logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Pinterest",
                  titleAr: "{{Pinterest}}",
                  body: "A visual discovery platform students use to collect inspiration and build mood boards before they start designing.",
                  bodyAr: "منصة اكتشاف بصري يستخدمها الطلاب لجمع الإلهام وبناء لوحات الأفكار قبل أن يبدأوا التصميم.",
                },
              ].map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <EditableImage
                      id={`g7-tool-${t.id}-img`}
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
                      id={`g7-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g7-tool-${t.id}-body`}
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
                <EditableText id="g7-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g7-path-title-2" as="span" defaultValue="A fitness app case study at the end." valueAr="دراسة حالة لتطبيق لياقة في النهاية." className="block" />
              </h2>
              <EditableText
                id="g7-path-body"
                as="p"
                defaultValue="From your first user interview to the Activea app, published as a Behance case study."
                valueAr="من أول مقابلة مع المستخدم إلى تطبيق {{Activea}}، منشورًا كدراسة حالة على {{Behance}}."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={MODULES} images={[g7Module01, g7Module02, g7Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g7-skills-title"
                as="h2"
                defaultValue="More than just pixels."
                valueAr="أكثر من مجرّد بكسلات."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g7-skills-body"
                as="p"
                defaultValue="Every graduate leaves with applied design skills, product thinking, and the soft skills to present their portfolio with confidence."
                valueAr="كلّ خرّيج صفّ سابع يغادر بمهارات تصميم تطبيقية وتفكير منتج ومهارات شخصية تؤهّله لعرض ملفّ أعماله بثقة."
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
                      id={`g7-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g7-skill-${s.id}-body`}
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
                      id={`g7-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g7-softskill-${s.id}-body`}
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
                <EditableText id="g7-capstone-title-1" as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id="g7-capstone-title-2" as="span" defaultValue="Activea Fitness App." valueAr="تطبيق اللياقة Activea." className="block text-primary" />
              </h2>
              <EditableText
                id="g7-capstone-body"
                as="p"
                defaultValue="By the end of this module, every student designs the Activea fitness app in Figma and presents it as a case study in their Behance portfolio."
                valueAr="بنهاية هذه الوحدة، يصمم كل طالب تطبيق اللياقة {{Activea}} في {{Figma}} ويعرضه كدراسة حالة في ملف أعماله على {{Behance}}."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Activea Fitness App",
                  titleAr: "تطبيق اللياقة {{Activea}}",
                  intro: "Students design Activea, a fitness mobile app, in Figma. They build the splash, onboarding, sign-in, sign-up and main app screens, and organize everything as a case study.",
                  introAr: "يصمم الطلاب تطبيق اللياقة {{Activea}} في {{Figma}}. يبنون شاشة البداية وشاشات التعريف بالتطبيق وتسجيل الدخول وإنشاء الحساب والشاشات الرئيسية، وينظّمون كل ذلك كدراسة حالة.",
                  bullets: [
                    "Splash & Onboarding: Welcome users with a branded splash screen and clear intro screens.",
                    "Sign In & Sign Up: Design login, sign-up and OTP screens with helpful popups.",
                    "Main Screens: Build list, details, dashboard, form and empty-state screens.",
                  ],
                  bulletsAr: [
                    "شاشة البداية والتعريف: رحّب بالمستخدمين بشاشة بداية تحمل هوية التطبيق وشاشات تعريف واضحة.",
                    "تسجيل الدخول وإنشاء الحساب: صمّم شاشات الدخول والتسجيل ورمز التحقق مع نوافذ منبثقة مفيدة.",
                    "الشاشات الرئيسية: ابنِ شاشات القوائم والتفاصيل ولوحة المعلومات والنماذج والحالات الفارغة.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "Activea Fitness App preview",
                },
                {
                  id: "p2",
                  title: "Behance Case Study",
                  titleAr: "دراسة الحالة على {{Behance}}",
                  intro: "Students turn their Activea project into a case study that explains the problem, their research and design decisions, then publish it on Behance.",
                  introAr: "يحوّل الطلاب مشروع {{Activea}} إلى دراسة حالة تشرح المشكلة والبحث وقرارات التصميم، ثم ينشرونها على {{Behance}}.",
                  bullets: [
                    "Tell the Story: Show the problem, your research and how the design evolved.",
                    "Publish & Present: Share the case study on Behance and present it with confidence.",
                  ],
                  bulletsAr: [
                    "احكِ القصة: اعرض المشكلة والبحث وكيف تطوّر التصميم.",
                    "انشر واعرض: شارك دراسة الحالة على {{Behance}} واعرضها بثقة.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their Behance case study on stage",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g7-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g7-capstone-${p.id}-intro`}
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
                                id={`g7-capstone-${p.id}-b${i}`}
                                as="span"
                                defaultValue={b}
                                valueAr={p.bulletsAr[i]}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                    const ImageBlock = (
                      <div
                        style={{
                          maxWidth: p.id === "p2" ? "calc(100% - 64px)" : "calc(100% - 32px)",
                          maxHeight: p.id === "p2" ? "calc(100% - 64px)" : "calc(100% - 32px)",
                        }}
                        className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27]"
                      >

                        <EditableImage
                          id={`g7-capstone-${p.id}-image`}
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
        {/* ============ MODULE 2 ============ */}
        <section
          id="module-2"
          data-module-section
          className="scroll-mt-24 mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
          style={{
            background:
              "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
          }}
        >

          {/* HERO */}
          <section data-pdf-section="hero">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
              <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
                <div className="text-center lg:text-start pt-3 lg:pt-0">
                  <span className="block module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4 mx-auto lg:mx-0">{lang === "ar" ? "الوحدة 2 : تصميم الويب ومبادئ تجربة المستخدم" : "Module 2 : Web Design & UX Principles"}</span>
                  <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                    <span className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl">{lang === "ar" ? "صمّم مواقع ويب متجاوبة" : "Design Responsive Websites"}</span>
                    <span className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]">{lang === "ar" ? "باستخدام Figma" : "Using Figma"}</span>
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10">
                    {lang === "ar"
                      ? "يتعلم الطلاب تصميم مواقع ويب متجاوبة وسهلة الاستخدام في Figma باستخدام Auto Layout والمكوّنات والمتغيّرات وأنظمة التصميم. يصممون صفحات هبوط ويطبّقون قوانين تجربة المستخدم والبحث والفلاتر والتفاعلات الدقيقة والتحفيز باللعب، ويقيّمون المواقع باستخدام مبادئ نيلسن العشرة لقابلية الاستخدام."
                      : "Students learn to design responsive, user-friendly websites in Figma using Auto Layout, Components, Variants and Design Systems. They create landing pages, apply UX laws, search and filters, microinteractions and gamification, and evaluate websites with Nielsen's 10 usability heuristics."}
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                    <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                    <span>{lang === "ar" ? "3 أقسام · 12 درسًا · تصميم الويب و UX" : "3 sections · 12 lessons · Web Design & UX"}</span>
                  </div>
                </div>
                <div className="relative flex items-start justify-center">
                  <div className="relative w-full max-w-[520px] mx-auto aspect-[3/2]">
                    <img src={g7Module2Hero} alt="Talabat website redesign in Figma" className="w-full h-full object-cover rounded-3xl drop-shadow-2xl" />
                    <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                      <div className="font-mono-eyebrow opacity-90 !text-accent-foreground">{lang === "ar" ? "المشروع النهائي" : "Final Project"}</div>
                      <div className="font-semibold text-lg leading-tight">{lang === "ar" ? "إعادة تصميم موقع طلبات" : "Talabat Website Redesign"}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TOOLS & TECHNOLOGIES */}
          <section data-pdf-section="tools" className="bg-primary-soft/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
                  <span className="block">{lang === "ar" ? "المنظومة التقنية." : "The Tech Stack."}</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{lang === "ar" ? "منصّات تصميم احترافية ومنهجيات للمصمّمين الشباب." : "Professional design platforms and methodologies for young UX designers."}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
                {[
                  {
                    id: "figma",
                    image: logoPictoblox,
                    alt: "Figma logo",
                    tint: "bg-primary-soft",
                    title: "Figma",
                    titleAr: "Figma",
                    body: "Used to design responsive web pages with layout grids, Auto Layout, components, variants and design systems, then bring them to life with interactive prototypes.",
                    bodyAr: "يُستخدم لتصميم صفحات ويب متجاوبة باستخدام شبكات التخطيط و{{Auto Layout}} والمكوّنات والمتغيّرات وأنظمة التصميم، ثم تحويلها إلى نماذج تفاعلية نابضة بالحياة.",
                  },
                  {
                    id: "behance",
                    image: aiAssistantsImg,
                    alt: "ChatGPT and Claude logos",
                    tint: "bg-[#F0F4FF]",
                    title: "AI Design Assistants",
                    titleAr: "مساعدو التصميم بالذكاء الاصطناعي",
                    body: "ChatGPT, Claude, Google Stitch and Lovable help students generate layouts, design-system ideas, landing pages and UX reviews, which they then refine in Figma.",
                    bodyAr: "يساعد {{ChatGPT}} و{{Claude}} و{{Google Stitch}} و{{Lovable}} الطلاب على توليد التخطيطات وأفكار أنظمة التصميم وصفحات الهبوط ومراجعات تجربة المستخدم، ثم يحسّنونها في {{Figma}}.",
                  },
                  {
                    id: "canva",
                    image: logoCanva,
                    alt: "Canva logo",
                    tint: "bg-[#FCF9E5]",
                    title: "Canva",
                    titleAr: "Canva",
                    body: "Used to build the final presentation and portfolio that walk peers and parents through their UX decisions and website redesign.",
                    bodyAr: "لبناء العرض التقديمي النهائي وملف الأعمال اللذين يشرحان للأصدقاء والأهل قرارات تجربة المستخدم وإعادة تصميم الموقع.",
                  },
                ].map((t) => (
                  <div
                    key={t.id}
                    className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                      <img
                        src={t.image}
                        alt={t.alt}
                        loading="lazy"
                        width={768}
                        height={512}
                        className="max-h-[72%] max-w-[63%] object-scale-down"
                      />
                    </div>
                    <div className="px-2 pb-2 text-center">
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground">{lang === "ar" ? t.titleAr : t.title}</h3>
                      <p className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed">{lang === "ar" ? t.bodyAr : t.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* LEARNING OUTCOMES */}
          <section data-pdf-section="outcomes" style={{ backgroundColor: "#E6F3FA" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
                  <span className="block">{lang === "ar" ? "أربع مخرجات تعلّم." : "Four Learning Outcomes."}</span>
                  <span className="block">{lang === "ar" ? "مصمّم ويب واحد." : "One Web Designer."}</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{lang === "ar" ? "مهارات حقيقية قابلة للنقل تجمع بين التصميم الإبداعي والتخطيط التقني." : "Real, transferable skills bridging creative design and technical layouts."}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                {[
                  { icon: iconCodeXml, title: "Design for the Web", titleAr: "صمّم للويب", body: "Move from mobile to desktop with layout grids, Auto Layout, components and variants.", bodyAr: "انتقل من الموبايل إلى الكمبيوتر باستخدام شبكات التخطيط و{{Auto Layout}} والمكوّنات والمتغيّرات." },
                  { icon: iconBrick, title: "Build Responsive Systems", titleAr: "ابنِ أنظمة متجاوبة", body: "Create responsive pages and design systems, using AI assistants to speed up the work.", bodyAr: "أنشئ صفحات متجاوبة وأنظمة تصميم، مستعينًا بمساعدي الذكاء الاصطناعي لتسريع العمل." },
                  { icon: iconDatabase, title: "Apply UX Laws", titleAr: "طبّق قوانين تجربة المستخدم", body: "Use UX laws, search and filters, microinteractions and gamification to improve the experience.", bodyAr: "استخدم قوانين تجربة المستخدم والبحث والفلاتر والتفاعلات الدقيقة والتحفيز باللعب لتحسين التجربة." },
                  { icon: iconController, title: "Evaluate & Redesign", titleAr: "قيّم وأعد التصميم", body: "Use Nielsen's 10 usability heuristics to find problems in a real website and redesign it.", bodyAr: "استخدم مبادئ نيلسن العشرة لقابلية الاستخدام لاكتشاف المشكلات في موقع حقيقي وإعادة تصميمه." },
                ].map((o, i) => (
                  <div key={i} className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                    <div className="mb-5 flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                      <img src={o.icon} alt="" aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground">{lang === "ar" ? o.titleAr : o.title}</h3>
                    <p className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed">{lang === "ar" ? o.bodyAr : o.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROADMAP */}
          <section data-pdf-section="roadmap">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16 md:mb-20">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                  <span className="block">{lang === "ar" ? "خارطة طريقك خطوة بخطوة." : "Your Step-by-Step Roadmap."}</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{lang === "ar" ? "من أول صفحة ويب إلى موقع متجاوب وتفاعلي معاد تصميمه بالكامل." : "From your first web page to a fully redesigned, interactive website."}</p>
              </div>
              <VerticalRoadmap
                modules={[
                  { id: "g7m2-s1", badge: "Section 1 · From Mobile to Web", badgeAr: "القسم 1 · من الموبايل إلى الويب", title: "From Mobile to Web", titleAr: "من الموبايل إلى الويب", body: "Learn how web design differs from mobile, set up layout grids, and build web pages faster with Auto Layout, AI tools like Google Stitch, components and variants.", bodyAr: "تعرّف على اختلاف تصميم الويب عن الموبايل، وأعدّ شبكات التخطيط، وابنِ صفحات الويب بسرعة أكبر باستخدام {{Auto Layout}} وأدوات ذكاء اصطناعي مثل {{Google Stitch}} والمكوّنات والمتغيّرات.", skill: "Web Layouts", lessons: [] },
                  { id: "g7m2-s2", badge: "Section 2 · Responsive Design & Landing Pages", badgeAr: "القسم 2 · التصميم المتجاوب وصفحات الهبوط", title: "Responsive Design & Landing Pages", titleAr: "التصميم المتجاوب وصفحات الهبوط", body: "Make designs adapt to every screen, build a design system with AI assistants like ChatGPT and Claude, and design a storytelling landing page with Lovable and mockups.", bodyAr: "اجعل التصاميم تتكيّف مع كل الشاشات، وابنِ نظام تصميم بمساعدة {{ChatGPT}} و{{Claude}}، وصمّم صفحة هبوط تروي قصة باستخدام {{Lovable}} والنماذج العرضية.", skill: "Design Systems", lessons: [] },
                  { id: "g7m2-s3", badge: "Section 3 · UX Laws, Heuristics & Prototypes", badgeAr: "القسم 3 · قوانين تجربة المستخدم ومبادئ قابلية الاستخدام والنماذج", title: "UX Laws, Heuristics & Prototypes", titleAr: "قوانين تجربة المستخدم ومبادئ قابلية الاستخدام والنماذج", body: "Apply UX laws, filters, microinteractions and gamification, become a UX detective who finds and fixes problems with Nielsen's 10 heuristics, and bring your website to life.", bodyAr: "طبّق قوانين تجربة المستخدم والفلاتر والتفاعلات الدقيقة والتحفيز باللعب، وكن محققًا في تجربة المستخدم يكتشف المشكلات ويصلحها بمبادئ نيلسن العشرة، ثم اجعل موقعك نابضًا بالحياة.", skill: "UX Evaluation", lessons: [] },
                ]}
                images={[g7m2Section1, g7m2Section2, g7m2Section3]}
                hideSubtitle
              />
            </div>
          </section>

          {/* SKILLS */}
          <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5">{lang === "ar" ? "أكثر من مجرّد بكسلات." : "More than just pixels."}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">{lang === "ar" ? "كل خرّيج يخرج بمهارات تصميم تطبيقية وتفكير في المنتج والمهارات الشخصية لتقديم أعماله بثقة." : "Every graduate leaves with applied design skills, product thinking, and the soft skills to present their portfolio with confidence."}</p>
              </div>
              <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات التقنية" : "Technical Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { icon: iconG5Syntax, t: "Auto Layout & Components", tAr: "{{Auto Layout}} والمكوّنات", b: "Build flexible layouts with Auto Layout, reusable components and variants.", bAr: "ابنِ تخطيطات مرنة باستخدام {{Auto Layout}} والمكوّنات والمتغيّرات القابلة لإعادة الاستخدام." },
                    { icon: iconG5Game, t: "Responsive Design", tAr: "التصميم المتجاوب", b: "Design layouts that adapt across desktop, tablet and mobile screens.", bAr: "صمّم تخطيطات تتكيّف مع شاشات الكمبيوتر والأجهزة اللوحية والموبايل." },
                    { icon: iconG5Logic, t: "Microinteractions & Animation", tAr: "التفاعلات الدقيقة والحركة", b: "Add hover states, microinteractions and AI-generated animations to your prototype.", bAr: "أضف حالات التمرير والتفاعلات الدقيقة والحركات المولّدة بالذكاء الاصطناعي إلى نموذجك." },
                    { icon: iconG5Debug, t: "Design Systems with AI", tAr: "أنظمة التصميم بالذكاء الاصطناعي", b: "Create a consistent design system with the help of AI assistants.", bAr: "أنشئ نظام تصميم متناسقًا بمساعدة أدوات الذكاء الاصطناعي." },
                  ].map((s, i) => (
                    <div key={i} className="bg-primary-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <h3 className="text-lg font-semibold mb-2">{lang === "ar" ? s.tAr : s.t}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{lang === "ar" ? s.bAr : s.b}</p>
                    </div>
                  ))}
                </div>
                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { icon: iconG5Creative, t: "Visual Storytelling", tAr: "السرد البصري", b: "Use storytelling to design landing pages that guide visitors to act.", bAr: "استخدم السرد القصصي لتصميم صفحات هبوط ترشد الزوار إلى اتخاذ إجراء." },
                    { icon: iconG5Resilience, t: "UX Evaluation", tAr: "تقييم تجربة المستخدم", b: "Spot usability problems with Nielsen's 10 heuristics and suggest fixes.", bAr: "اكتشف مشكلات قابلية الاستخدام بمبادئ نيلسن العشرة واقترح حلولًا لها." },
                    { icon: iconG5Portfolio, t: "User-Centric Thinking", tAr: "التفكير المتمحور حول المستخدم", b: "Apply UX laws so every design decision makes the user's task easier.", bAr: "طبّق قوانين تجربة المستخدم ليجعل كل قرار تصميمي مهمة المستخدم أسهل." },
                    { icon: iconG5Pitch, t: "Gamification Strategy", tAr: "استراتيجية التحفيز باللعب", b: "Use progress bars, badges and rewards to keep users engaged.", bAr: "استخدم أشرطة التقدّم والشارات والمكافآت لإبقاء المستخدمين متفاعلين." },
                  ].map((s, i) => (
                    <div key={i} className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <h3 className="text-lg font-semibold mb-2">{lang === "ar" ? s.tAr : s.t}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{lang === "ar" ? s.bAr : s.b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>


          {/* CAPSTONE */}
          <section data-pdf-section="capstone">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5">
                  <span className="block">{lang === "ar" ? "المشروع الختامي." : "The Final Project."}</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{lang === "ar" ? "تقييم موقع حقيقي بمبادئ قابلية الاستخدام وإعادة تصميمه كنموذج تفاعلي." : "Evaluate a real website with usability heuristics and redesign it as an interactive prototype."}</p>
              </div>
              <div className="space-y-12 sm:space-y-16">
                {[
                  { id: "m2p1", title: "Talabat Website Redesign", titleAr: "إعادة تصميم موقع طلبات", intro: "Students evaluate the Talabat website using Nielsen's 10 usability heuristics, find its usability problems, and redesign it in Figma as an interactive prototype with hover states, microinteractions and animation.", introAr: "يقيّم الطلاب موقع طلبات باستخدام مبادئ نيلسن العشرة لقابلية الاستخدام، ويكتشفون مشكلاته، ثم يعيدون تصميمه في {{Figma}} كنموذج تفاعلي يتضمن حالات التمرير والتفاعلات الدقيقة والحركة.", image: webAppUiGif, alt: "Talabat website redesign prototype" },
                  { id: "m2p2", title: "Pitch & Present", titleAr: "التقديم والعرض", intro: "Students present their redesign with Canva, explaining the problems they found, the heuristics behind each fix, and how the new design improves the experience.", introAr: "يعرض الطلاب إعادة التصميم باستخدام {{Canva}}، ويشرحون المشكلات التي اكتشفوها والمبادئ التي استندوا إليها في كل حل، وكيف يحسّن التصميم الجديد التجربة.", image: g7m2Pitch, alt: "Student presenting a web app design" },
                ].map((p, idx) => {
                  const imageFirst = idx % 2 === 1;
                  const TextBlock = (
                    <div>
                      <h3 className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4">{lang === "ar" ? p.titleAr : p.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">{lang === "ar" ? p.introAr : p.intro}</p>
                    </div>
                  );
                  const ImageBlock = (
                    <div className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27]" style={{ maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 32px)" }}>
                      <img src={p.image} alt={p.alt} loading="lazy" className="!w-full !h-full block object-cover" />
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
        </section>
      </main>
    </>
  );
}
