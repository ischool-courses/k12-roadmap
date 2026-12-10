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
import g7Module2Hero from "@/assets/g7-module2-hero.webp";
import g7m2Pitch from "@/assets/g7m2-pitch.jpg";
import g7m2Section1 from "@/assets/g7m2-section1.png";
import g7m2Section2 from "@/assets/g7m2-section2.png";
import g7m2Section3 from "@/assets/g7m2-section3.webp";
import { Download } from "lucide-react";
import heroImg from "@/assets/g7-hero-v2.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g7-capstone-1.webp";
import webAppUiGif from "@/assets/g7m2-web-app-ui.webp";
import fitmeAppStaticImg from "@/assets/g4-capstone-1-static.webp";
import pitchStageImg from "@/assets/g7-capstone-2-behance.png";
import logoPictoblox from "@/assets/g7-tool-1.png";
import logoCanva from "@/assets/g4-tool-2.webp";
import behanceImg from "@/assets/g7-tool-behance.png";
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
          "Grade 7 App Designer journey: master UI/UX principles and design interactive mobile app prototypes with Figma.",
      },
      { property: "og:title", content: "Grade 7 — App Designer" },
      {
        property: "og:description",
        content:
          "Design beautiful, user-centered mobile apps with Figma — from wireframes to interactive prototypes.",
      },
    ],
  }),
  component: Grade7Page,
});

const TECH_SKILLS = [
  {
    id: "figma-proto",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Figma Prototyping",
    titleAr: "النماذج التفاعلية في فيغما",
    body: "Build clickable, animated prototypes that simulate real mobile app experiences.",
    bodyAr: "ابنِ نماذج تفاعلية متحرّكة تحاكي تجارب تطبيقات الموبايل الحقيقية.",
  },
  {
    id: "ui-ux-arch",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "UI/UX Architecture",
    titleAr: "هندسة واجهة وتجربة المستخدم",
    body: "Structure layouts, hierarchy, and user flows that feel intuitive from first tap.",
    bodyAr: "نظّم التخطيطات والتسلسل الهرمي وتدفّق المستخدم لتجربة بديهية من أوّل لمسة.",
  },
  {
    id: "smart-animations",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Smart Animations",
    titleAr: "الرسوم المتحرّكة الذكية",
    body: "Use Figma smart animate to create fluid transitions between screens and states.",
    bodyAr: "استخدم الرسوم الذكية في فيغما لإنشاء انتقالات سلسة بين الشاشات والحالات.",
  },
  {
    id: "responsive",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Responsive Layouts",
    titleAr: "تخطيطات متجاوبة",
    body: "Design with auto-layout and constraints so screens adapt to any device.",
    bodyAr: "صمّم باستخدام التخطيط التلقائي والقيود لتتكيّف الشاشات مع أي جهاز.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "empathy",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "User-Centered Empathy",
    titleAr: "التعاطف المتمحور حول المستخدم",
    body: "Step into the user's shoes to design experiences that solve real problems.",
    bodyAr: "ضع نفسك مكان المستخدم لتصمّم تجارب تحلّ مشكلات حقيقية.",
  },
  {
    id: "storytelling",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Visual Storytelling",
    titleAr: "السرد البصري",
    body: "Communicate ideas and product journeys through visuals, color, and typography.",
    bodyAr: "أوصل الأفكار ورحلات المنتج عبر الصور والألوان والخطوط.",
  },
  {
    id: "critique",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Constructive Critique",
    titleAr: "النقد البنّاء",
    body: "Give and receive design feedback that pushes work forward with respect and clarity.",
    bodyAr: "قدّم وتقبّل ملاحظات التصميم بطريقة تدفع العمل قدماً باحترام ووضوح.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Portfolio Presentation",
    titleAr: "عرض الأعمال",
    body: "Curate and present your design work like a professional product designer.",
    bodyAr: "نسّق واعرض أعمال التصميم الخاصّة بك كمصمّم منتجات محترف.",
  },
];

const MODULES = [
  {
    id: "g7m1",
    badge: "Module 01 · UI/UX Foundations & Wireframing",
    badgeAr: "الوحدة 01 · أساسيات UI/UX والوايرفريم",
    title: "UI/UX Foundations & Wireframing",
    titleAr: "أساسيات UI/UX والوايرفريم",
    body: "Discover the psychology behind good design. Master the Figma workspace and learn to map out user flows by building low-fidelity wireframes.",
    bodyAr: "اكتشف علم النفس وراء التصميم الجيّد. أتقن مساحة العمل في {{Figma}} وتعلّم رسم تدفّقات المستخدم ببناء وايرفريم منخفض الدقّة.",
    skill: "UI/UX Foundations",
    lessons: [],
  },
  {
    id: "g7m2",
    badge: "Module 02 · Visual Design & Prototyping",
    badgeAr: "الوحدة 02 · التصميم البصري والنماذج التفاعلية",
    title: "Visual Design & Prototyping",
    titleAr: "التصميم البصري والنماذج التفاعلية",
    body: "Add life to your blueprints! Apply color rules, drop shadows, and high-quality plugins to build stunning screens, then connect them with animated prototypes.",
    bodyAr: "امنح مخطّطاتك الحياة! طبّق قواعد الألوان والظلال وملحقات عالية الجودة لبناء شاشات مذهلة، ثم اربطها بنماذج تفاعلية متحرّكة.",
    skill: "Visual Design",
    lessons: [],
  },
  {
    id: "g7m3",
    badge: "Module 03 · Advanced Screens & Portfolio Pitch",
    badgeAr: "الوحدة 03 · الشاشات المتقدّمة وعرض الأعمال",
    title: "Advanced Screens & Portfolio Pitch",
    titleAr: "الشاشات المتقدّمة وعرض الأعمال",
    body: "Design complex user interfaces like onboarding and login pathways. Conclude the semester by publishing your interactive app to a professional Behance portfolio.",
    bodyAr: "صمّم واجهات مستخدم معقّدة مثل مسارات الإعداد وتسجيل الدخول. اختتم الفصل بنشر تطبيقك التفاعلي على ملفّ أعمال احترافي على {{Behance}}.",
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
              <span className="block module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4 mx-auto lg:mx-0">Module 1 : Sketch & Wire</span>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g7-hero-title-1" as="span" defaultValue={"Design Mobile App UI/UX"} valueAr={"صمّم واجهات تطبيقات الموبايل"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g7-hero-title-2" as="span" defaultValue="Using Figma" valueAr="باستخدام {{Figma}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g7-hero-body"
                as="p"
                defaultValue="Explore the psychology of digital products. Students learn key UI/UX principles, master Figma to create interactive prototypes, and build beautiful, user-centered mobile applications from scratch."
                valueAr="استكشف علم النفس وراء المنتجات الرقمية. يتعلّم الطلاب مبادئ {{UI/UX}} الأساسية، ويتقنون {{Figma}} لإنشاء نماذج تفاعلية، ويبنون تطبيقات موبايل جميلة متمحورة حول المستخدم من الصفر."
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
                  alt="Grade 7 App Designer hero"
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
                    defaultValue="FurEver Pet Care App"
                    valueAr="تطبيق FurEver Pet Care"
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
                defaultValue="Real, transferable skills that bridge user empathy and interactive product design."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر التعاطف مع المستخدم وتصميم المنتجات التفاعلية."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g7-outcome-1",
                  title: "Master UI/UX Principles",
                  titleAr: "أتقن مبادئ UI/UX",
                  body: "Explore the psychology of user flow, layout architecture, and color contrast.",
                  bodyAr: "استكشف علم النفس وراء تدفّق المستخدم وهندسة التخطيط وتباين الألوان.",
                },
                {
                  icon: iconBrick,
                  id: "g7-outcome-2",
                  title: "Wireframe to Prototype",
                  titleAr: "من الوايرفريم إلى النموذج التفاعلي",
                  body: "Utilize Figma to transition from basic low-fidelity wireframes to fully interactive, high-fidelity mockups.",
                  bodyAr: "استخدم {{Figma}} للانتقال من وايرفريم منخفض الدقّة إلى نماذج تفاعلية عالية الدقّة بالكامل.",
                },
                {
                  icon: iconDatabase,
                  id: "g7-outcome-3",
                  title: "Design with Empathy",
                  titleAr: "صمّم بتعاطف",
                  body: "Incorporate user-centered thinking to build accessible and seamless digital experiences.",
                  bodyAr: "ادمج التفكير المتمحور حول المستخدم لبناء تجارب رقمية سهلة الوصول وسلسة.",
                },
                {
                  icon: iconController,
                  id: "g7-outcome-4",
                  title: "Build an E-Portfolio",
                  titleAr: "ابنِ ملفّ أعمال رقمي",
                  body: "Publish interactive app prototypes to a professional Behance profile.",
                  bodyAr: "انشر نماذج تطبيقاتك التفاعلية على ملفّ {{Behance}} احترافي.",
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
                  title: "Figma",
                  titleAr: "{{Figma}}",
                  body: "The industry standard for digital product design. Students use it to draw wireframes, apply visual styling, and build highly interactive, clickable prototypes.",
                  bodyAr: "المعيار الصناعي لتصميم المنتجات الرقمية. يستخدمه الطلاب لرسم الوايرفريم وتطبيق التنسيق البصري وبناء نماذج تفاعلية قابلة للنقر.",
                },
                {
                  id: "behance",
                  image: behanceImg,
                  alt: "Behance illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "Behance",
                  titleAr: "{{Behance}}",
                  body: "The world's largest creative network. Students will curate, publish, and showcase their custom UI/UX design portfolios to a professional audience.",
                  bodyAr: "أكبر شبكة إبداعية في العالم. سيقوم الطلاب بتنسيق ونشر وعرض ملفّات أعمال تصميم {{UI/UX}} الخاصّة بهم أمام جمهور احترافي.",
                },
                {
                  id: "canva",
                  image: logoCanva,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to structure highly visual, professional presentations to pitch their mobile apps to peers and parents.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لبناء عروض تقديمية احترافية بصرية لتقديم تطبيقاتهم للأقران والأهل.",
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
                <EditableText id="g7-path-title-2" as="span" defaultValue="A published portfolio at the end." valueAr="ملفّ أعمال منشور في النهاية." className="block" />
              </h2>
              <EditableText
                id="g7-path-body"
                as="p"
                defaultValue="From your first wireframe to an interactive mobile app published on Behance."
                valueAr="من أوّل وايرفريم إلى تطبيق موبايل تفاعلي منشور على {{Behance}}."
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
                <EditableText id="g7-capstone-title-2" as="span" defaultValue="FurEver Pet Care App." valueAr="تطبيق FurEver Pet Care." className="block text-primary" />
              </h2>
              <EditableText
                id="g7-capstone-body"
                as="p"
                defaultValue="By the end of this course, every student designs and proudly presents a fully interactive mobile app prototype, published to their own Behance portfolio."
                valueAr="بنهاية الكورس، يصمّم كلّ طالب نموذج تطبيق موبايل تفاعلي بالكامل ويعرضه بفخر، منشوراً على ملفّ أعماله الخاصّ على {{Behance}}."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "FurEver Pet Care App",
                  titleAr: "تطبيق FurEver Pet Care",
                  intro: "Bring your ideas to life! Students design a fully interactive mobile app prototype featuring animated onboarding, adoption profiles, a clinic locator, and a pet food shop.",
                  introAr: "حوّل أفكارك إلى واقع! يصمّم الطلاب نموذج تطبيق موبايل تفاعلي بالكامل يتضمّن إعداداً متحرّكاً وملفّات تبنّي ومحدّد عيادات ومتجر طعام للحيوانات.",
                  bullets: [
                    "Animated Onboarding: Welcome users with smooth, smart-animated intro screens.",
                    "Adoption Profiles: Design detailed pet profile cards with photos and stories.",
                    "Clinic Locator & Shop: Build connected screens for finding clinics and shopping pet food.",
                  ],
                  bulletsAr: [
                    "إعداد متحرّك: رحّب بالمستخدمين بشاشات افتتاحية سلسة برسوم ذكية.",
                    "ملفّات التبنّي: صمّم بطاقات ملفّات تعريف الحيوانات بالصور والقصص.",
                    "محدّد العيادات والمتجر: ابنِ شاشات مترابطة للعثور على العيادات وتسوّق طعام الحيوانات.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "FurEver Pet Care App preview",
                },
                {
                  id: "p2",
                  title: "Behance Portfolio Launch",
                  titleAr: "إطلاق ملفّ Behance",
                  intro: "Step into the design industry. Students publish their Figma prototypes to a professional Behance portfolio and present their UX journey to an audience.",
                  introAr: "اخطُ نحو صناعة التصميم. ينشر الطلاب نماذج {{Figma}} الخاصّة بهم على ملفّ {{Behance}} احترافي ويعرضون رحلة {{UX}} أمام جمهور.",
                  bullets: [
                    "Behance Publishing: Upload and curate your prototypes on a professional portfolio.",
                    "UX Storytelling: Walk an audience through your design decisions and user journey.",
                  ],
                  bulletsAr: [
                    "النشر على {{Behance}}: ارفع ونسّق نماذجك على ملفّ أعمال احترافي.",
                    "سرد {{UX}}: اشرح للجمهور قراراتك التصميمية ورحلة المستخدم.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their Behance portfolio on stage",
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
                  <span className="block module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4 mx-auto lg:mx-0">{lang === "ar" ? "الوحدة 2 : مختبر النموذج" : "Module 2 : Prototype Lab"}</span>
                  <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                    <span className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl">{lang === "ar" ? "صمّم تطبيق الويب الخاص بك" : "Design your Web App"}</span>
                    <span className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]">{lang === "ar" ? "بواجهة UI/UX عبر Figma" : "UI/UX Using Figma"}</span>
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10">
                    {lang === "ar"
                      ? "تحوّل إلى مصمّم ويب! سيتعلّم الطلاب كيف يختلف تصميم الويب عن الجوال ليصنعوا تجارب ويب متجاوبة وجذّابة. سيتقنون عملية تصميم UX ذات الخمس مراحل، ومكتبات المكوّنات، والتحفيز باللعب لبناء واجهات ويب احترافية في Figma."
                      : "Become a web designer! Students will learn how web design differs from mobile design to create engaging, responsive web experiences. They will master the 5-stage UX design process, component libraries, and gamification to build professional web interfaces in Figma."}
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                    <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                    <span>{lang === "ar" ? "3 أقسام · 12 درسًا · تصميم UI/UX للويب" : "3 sections · 12 lessons · Web UI/UX Design"}</span>
                  </div>
                </div>
                <div className="relative flex items-start justify-center">
                  <div className="relative w-full max-w-[520px] mx-auto aspect-[3/2]">
                    <img src={g7Module2Hero} alt="Module 2 hero" className="w-full h-full object-cover rounded-3xl drop-shadow-2xl" />
                    <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                      <div className="font-mono-eyebrow opacity-90 !text-accent-foreground">{lang === "ar" ? "المشروع النهائي" : "Final Project"}</div>
                      <div className="font-semibold text-lg leading-tight">{lang === "ar" ? "نموذج واجهة تطبيق ويب" : "Web App UI Prototype"}</div>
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
                    body: "Used to design responsive web layouts, build reusable component libraries, and craft smooth, animated prototypes that simulate the final web experience.",
                    bodyAr: "يُستخدم لتصميم تخطيطات ويب متجاوبة، وبناء مكتبات مكوّنات قابلة لإعادة الاستخدام، وصياغة نماذج تفاعلية سلسة تحاكي تجربة الويب النهائية.",
                  },
                  {
                    id: "behance",
                    image: behanceImg,
                    alt: "Behance illustration",
                    tint: "bg-[#F0F4FF]",
                    title: "Behance",
                    titleAr: "Behance",
                    body: "Where students publish their finished Web App UI as a professional case study, documenting their UX process for a global creative audience.",
                    bodyAr: "حيث ينشر الطلاب نموذج واجهة تطبيق الويب النهائي كدراسة حالة احترافية توثّق عملية UX أمام جمهور إبداعي عالمي.",
                  },
                  {
                    id: "canva",
                    image: logoCanva,
                    alt: "Canva logo",
                    tint: "bg-[#FCF9E5]",
                    title: "Canva",
                    titleAr: "Canva",
                    body: "Used to build polished pitch decks that walk peers and parents through their UX decisions, responsive strategy, and micro-interactions.",
                    bodyAr: "لبناء عروض تقديمية أنيقة تشرح للأصدقاء والأهل قرارات UX واستراتيجية التصميم المتجاوب والتفاعلات الدقيقة.",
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
                  { icon: iconCodeXml, title: "Master Web UI Components", titleAr: "إتقان مكوّنات واجهة الويب", body: "Design responsive web pages using Figma components, variants, and masking techniques.", bodyAr: "تصميم صفحات ويب متجاوبة باستخدام مكوّنات Figma والمتغيّرات وتقنيات الأقنعة." },
                  { icon: iconBrick, title: "Apply the UX Design Process", titleAr: "تطبيق عملية تصميم UX", body: "Follow the 5-stage UX process to research, storyboard, and prototype user-centric designs.", bodyAr: "اتّباع عملية UX ذات الخمس مراحل للبحث ورسم القصص وبناء نماذج تركّز على المستخدم." },
                  { icon: iconDatabase, title: "Engineer Micro-Interactions", titleAr: "هندسة التفاعلات الدقيقة", body: "Use Figma's prototyping tools to build emotional, gamified, and highly interactive touch/click interfaces.", bodyAr: "استخدام أدوات النماذج في Figma لبناء واجهات لمس ونقر تفاعلية بطابع عاطفي ولعبي." },
                  { icon: iconController, title: "Build a Responsive Web App", titleAr: "بناء تطبيق ويب متجاوب", body: "Design a complete Web App UI that seamlessly transitions between desktop and mobile environments.", bodyAr: "تصميم واجهة تطبيق ويب كاملة تنتقل بسلاسة بين بيئتَي سطح المكتب والجوال." },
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
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{lang === "ar" ? "من أساسيات صفحات الويب إلى نموذج ويب تفاعلي متجاوب بالكامل." : "From web page fundamentals to a fully interactive, responsive web prototype."}</p>
              </div>
              <VerticalRoadmap
                modules={[
                  { id: "g7m2-s1", badge: "Section 1 · The UX Process & Storytelling", badgeAr: "القسم 1 · عملية UX والسرد البصري", title: "The UX Process & Storytelling", titleAr: "عملية UX والسرد البصري", body: "Dive into the 5-stage UX design process! Understand the difference between web and mobile, and learn how to use visual storytelling to captivate users.", bodyAr: "اغمس في عملية تصميم UX ذات الخمس مراحل! افهم الفرق بين تصميم الويب والجوال، وتعلّم كيفية استخدام السرد البصري لأسر انتباه المستخدمين.", skill: "UX Process", lessons: [] },
                  { id: "g7m2-s2", badge: "Section 2 · Smart Design & Emotion", badgeAr: "القسم 2 · التصميم الذكي والعاطفة", title: "Smart Design & Emotion", titleAr: "التصميم الذكي والعاطفة", body: "Bring your designs to life. Master Figma's Hero sections, masking, and smart components, while exploring how micro-interactions trigger user emotions.", bodyAr: "أضِف الحياة إلى تصاميمك. أتقن أقسام Hero والأقنعة والمكوّنات الذكية في Figma، واستكشف كيف تُثير التفاعلات الدقيقة مشاعر المستخدم.", skill: "Smart Design", lessons: [] },
                  { id: "g7m2-s3", badge: "Section 3 · Gamification & Responsive Web", badgeAr: "القسم 3 · التحفيز باللعب والويب المتجاوب", title: "Gamification & Responsive Web", titleAr: "التحفيز باللعب والويب المتجاوب", body: "Make it fun and functional! Learn how progress bars and badges keep users engaged, and master responsive design so your web app looks perfect on any screen.", bodyAr: "اجعله ممتعًا وعمليًا! تعلّم كيف تحافظ أشرطة التقدّم والشارات على تفاعل المستخدم، وأتقن التصميم المتجاوب ليبدو تطبيقك مثاليًا على أي شاشة.", skill: "Responsive Web", lessons: [] },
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
                    { icon: iconG5Syntax, t: "Figma Prototyping", tAr: "بناء النماذج في Figma", b: "Master Figma's interactive prototyping tools to build clickable web app flows.", bAr: "إتقان أدوات النماذج التفاعلية في Figma لبناء تدفّقات تطبيقات ويب قابلة للنقر." },
                    { icon: iconG5Game, t: "Responsive Design", tAr: "التصميم المتجاوب", b: "Build layouts that adapt seamlessly across desktop, tablet, and mobile screens.", bAr: "بناء تخطيطات تتكيّف بسلاسة عبر شاشات سطح المكتب والجهاز اللوحي والجوال." },
                    { icon: iconG5Logic, t: "Micro-Interactions", tAr: "التفاعلات الدقيقة", b: "Add emotional, gamified animations and transitions that bring your UI to life.", bAr: "إضافة رسوم متحرّكة وانتقالات عاطفية وتحفيزية تُحيي الواجهة." },
                    { icon: iconG5Debug, t: "Component Systems", tAr: "أنظمة المكوّنات", b: "Design with reusable smart components and variants for scalable design systems.", bAr: "التصميم بمكوّنات ذكية قابلة لإعادة الاستخدام ومتغيّرات لأنظمة تصميم قابلة للتوسّع." },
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
                    { icon: iconG5Creative, t: "Visual Storytelling", tAr: "السرد البصري", b: "Communicate ideas and product journeys through compelling visual narrative.", bAr: "إيصال الأفكار ورحلات المنتج عبر سرد بصري مؤثّر." },
                    { icon: iconG5Resilience, t: "Empathy in Design", tAr: "التعاطف في التصميم", b: "Understand and design for real user needs through the 5-stage UX process.", bAr: "فهم احتياجات المستخدمين الحقيقية والتصميم لها عبر عملية UX ذات الخمس مراحل." },
                    { icon: iconG5Portfolio, t: "User-Centric Thinking", tAr: "التفكير المتمحور حول المستخدم", b: "Put the user at the heart of every design decision and interaction.", bAr: "وضع المستخدم في قلب كل قرار تصميم وتفاعل." },
                    { icon: iconG5Pitch, t: "Gamification Strategy", tAr: "استراتيجية التحفيز باللعب", b: "Use game mechanics like progress bars and badges to drive engagement.", bAr: "استخدام آليات الألعاب كأشرطة التقدّم والشارات لتعزيز التفاعل." },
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
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{lang === "ar" ? "استعراض مهارات UI/UX المتقدّمة عبر نموذج ويب تفاعلي كامل." : "Showcasing advanced UI/UX skills with a complete interactive web prototype."}</p>
              </div>
              <div className="space-y-12 sm:space-y-16">
                {[
                  { id: "m2p1", title: "Web App UI Prototype", titleAr: "نموذج واجهة تطبيق ويب", intro: "Students engineer a fully interactive, responsive Web App UI in Figma. They will apply the 5-stage UX process, integrate smart components, and build smooth micro-interactions to create a professional user experience.", introAr: "يبني الطلاب نموذج واجهة تطبيق ويب تفاعليًا ومتجاوبًا بالكامل في Figma، مطبّقين عملية UX ذات الخمس مراحل ومدمجين المكوّنات الذكية والتفاعلات الدقيقة لتجربة مستخدم احترافية.", image: webAppUiGif, alt: "Web App UI prototype" },
                  { id: "m2p2", title: "Pitch & Present", titleAr: "التقديم والعرض", intro: "Students document their design journey, explaining their UX decisions, emotional design triggers, and responsive layout strategies to a live audience.", introAr: "يوثّق الطلاب رحلة التصميم ويشرحون قرارات UX ومحفّزات التصميم العاطفي واستراتيجيات التخطيط المتجاوب أمام جمهور مباشر.", image: g7m2Pitch, alt: "Student presenting a web app design" },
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
