import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { ModuleTag } from "@/components/ModuleTag";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g2Module01 from "@/assets/g2-module-01-v2.png";
import g2Module02 from "@/assets/g2-module-02-v2.png";
import g2Module03 from "@/assets/g2-module-03-v2.png";
import g2M2Module01 from "@/assets/g2-m2-module-01.png";
import g2M2Module02 from "@/assets/g2-m2-module-02.png";
import g2M2Module03 from "@/assets/g2-m2-module-03.png";
import { Download } from "lucide-react";
import heroImg from "@/assets/g2-hero.webp";
import g2M2HeroAsset from "@/assets/g2-m2-hero.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g2-capstone-1.webp";
import fitmeAppStaticImg from "@/assets/g2-capstone-1-static.webp";
import pitchStageImg from "@/assets/g2-pitch-v2.png";
import g2M2PitchImg from "@/assets/g2-m2-pitch.jpg";
import marioPreviewImg from "@/assets/g2-sneak.jpg";
import marioPreviewStaticImg from "@/assets/g2-sneak-static.webp";
import g2M2SpaceMissionAsset from "@/assets/g2-m2-space-mission.webp";
import logoPython from "@/assets/g2-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
import logoMblock from "@/assets/g2-tool-1.webp";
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
import iconG5PitchBlue from "@/assets/icons/g5-pitch-blue.svg";
import iconG5PortfolioBlue from "@/assets/icons/g5-portfolio-blue.svg";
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

export const Route = createFileRoute("/grade-2")({
  head: () => ({
    meta: [
      { title: "Grade 2 — Code & Craft · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 2 Code & Craft journey: code agents in Minecraft Education Edition while mastering algorithms, loops, and conditionals.",
      },
      { property: "og:title", content: "Grade 2 — Code & Craft" },
      {
        property: "og:description",
        content:
          "Turn screen time into skill time with game-based learning in the Minecraft universe.",
      },
    ],
  }),
  component: Grade2Page,
});

const TECH_SKILLS = [
  {
    id: "algo",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Algorithmic Logic",
    titleAr: "المنطق الخوارزمي",
    body: "Write clear, structured algorithms to solve puzzles and command digital agents.",
    bodyAr: "اكتب خوارزميات واضحة ومنظّمة لحلّ الألغاز وقيادة الوكلاء الرقميين.",
  },
  {
    id: "control",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Control Structures",
    titleAr: "هياكل التحكّم",
    body: "Use events, loops, and conditionals to control how programs flow and react.",
    bodyAr: "استخدم الأحداث والحلقات والشروط للتحكّم بكيفية تدفّق البرامج وتفاعلها.",
  },
  {
    id: "debug",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Code Debugging",
    titleAr: "تصحيح الشيفرة",
    body: "Hunt down bugs in broken programs and fix them with patience and logic.",
    bodyAr: "اصطد الأخطاء في البرامج المعطّلة وأصلحها بصبر ومنطق.",
  },
  {
    id: "game",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Game-Based Coding",
    titleAr: "البرمجة عبر الألعاب",
    body: "Build coded structures, solve missions, and shape worlds inside Minecraft.",
    bodyAr: "ابنِ هياكل مبرمجة، وحلّ المهامّ، وشكّل العوالم داخل {{Minecraft}}.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "spatial",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Spatial Problem Solving",
    titleAr: "حلّ المشكلات المكانية",
    body: "Think in 3D space to plan moves, build structures, and navigate worlds.",
    bodyAr: "فكّر في الفضاء الثلاثي لتخطيط الحركات وبناء الهياكل وتصفّح العوالم.",
  },
  {
    id: "reasoning",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Logical Reasoning",
    titleAr: "التفكير المنطقي",
    body: "Break problems into clear steps and follow logic from start to finish.",
    bodyAr: "قسّم المشكلات إلى خطوات واضحة واتبع المنطق من البداية إلى النهاية.",
  },
  {
    id: "resilience",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Resilience",
    titleAr: "المرونة",
    body: "Keep trying when code breaks and turn every bug into a learning win.",
    bodyAr: "استمرّ في المحاولة عند تعطّل الشيفرة، وحوّل كلّ خطأ إلى مكسب تعلّم.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Presentation",
    titleAr: "العرض الرقمي",
    body: "Design slides and confidently share your coded worlds with an audience.",
    bodyAr: "صمّم الشرائح وشارك عوالمك المبرمجة بثقة أمام الجمهور.",
  },
];

const MODULES = [
  {
    id: "g2m1",
    badge: "Module 01 · Foundations & Algorithms",
    badgeAr: "الوحدة 01 · الأساسيات والخوارزميات",
    title: "Foundations & Algorithms",
    titleAr: "الأساسيات والخوارزميات",
    body: "Discover what makes a computer tick. Students explore the basics of computer science and learn how to write algorithms to control their Minecraft Agent.",
    bodyAr: "اكتشف ما الذي يشغّل الحاسوب. يستكشف الطلاب أساسيات علم الحاسوب ويتعلّمون كتابة خوارزميات للتحكّم بوكيل {{Minecraft}}.",
    skill: "Algorithmic Thinking",
    lessons: [],
  },
  {
    id: "g2m2",
    badge: "Module 02 · Events, Loops & Debugging",
    badgeAr: "الوحدة 02 · الأحداث والحلقات وتصحيح الأخطاء",
    title: "Events, Loops & Debugging",
    titleAr: "الأحداث والحلقات وتصحيح الأخطاء",
    body: "Level up your logic! Automate repetitive tasks using loops, trigger actions with events, and learn how to fix broken code.",
    bodyAr: "ارتقِ بمنطقك! أتمتة المهامّ المتكرّرة بالحلقات، وشغّل الإجراءات بالأحداث، وتعلّم إصلاح الشيفرة المعطّلة.",
    skill: "Control Flow",
    lessons: [],
  },
  {
    id: "g2m3",
    badge: "Module 03 · Smart Logic & The Final Build",
    badgeAr: "الوحدة 03 · المنطق الذكي والبناء النهائي",
    title: "Smart Logic & The Final Build",
    titleAr: "المنطق الذكي والبناء النهائي",
    body: "Make your code smart. Use conditionals and operators to make decisions, then combine everything to build an entire coded town.",
    bodyAr: "اجعل شيفرتك ذكية. استخدم الشروط والمعاملات لاتّخاذ القرارات، ثم اجمع كلّ شيء لبناء بلدة مبرمجة كاملة.",
    skill: "Project Ownership",
    lessons: [],
  },
];

const TECH_SKILLS_M2 = [
  {
    id: "cond-loops",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Conditional & Nested Loops",
    titleAr: "الحلقات الشرطية والمتداخلة",
    body: "Build loops that adapt to conditions and stack inside one another to solve complex challenges.",
    bodyAr: "ابنِ حلقات تتكيّف مع الشروط وتتداخل لحلّ تحدّيات معقّدة.",
  },
  {
    id: "variables",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Variables & Data Types",
    titleAr: "المتغيّرات وأنواع البيانات",
    body: "Use variables to store and update information using the right data types, like a real coder.",
    bodyAr: "استخدم المتغيّرات لتخزين المعلومات وتحديثها بأنواع البيانات المناسبة كمبرمج حقيقي.",
  },
  {
    id: "operators",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Logical Operators",
    titleAr: "المعاملات المنطقية",
    body: "Combine conditions with AND, OR, and NOT to make programs that think and decide.",
    bodyAr: "اجمع الشروط باستخدام AND و OR و NOT لإنشاء برامج تفكّر وتقرّر.",
  },
  {
    id: "tracing",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Code Tracing & Debugging",
    titleAr: "تتبّع وتصحيح الشيفرة",
    body: "Read through code step-by-step to find and fix bugs in complex scripts with confidence.",
    bodyAr: "اقرأ الشيفرة خطوة بخطوة لاكتشاف الأخطاء وإصلاحها في السكربتات المعقّدة بثقة.",
  },
];

const SOFT_SKILLS_M2 = [
  {
    id: "algo-think",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Algorithmic Thinking",
    titleAr: "التفكير الخوارزمي",
    body: "Break missions into clear, ordered steps the agent can follow without getting stuck.",
    bodyAr: "قسّم المهامّ إلى خطوات واضحة ومرتّبة يستطيع الوكيل اتباعها دون أن يعلق.",
  },
  {
    id: "problem",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Problem Solving",
    titleAr: "حلّ المشكلات",
    body: "Tackle tricky Minecraft missions by analyzing the goal and choosing the smartest path.",
    bodyAr: "واجه مهامّ {{Minecraft}} الصعبة بتحليل الهدف واختيار أذكى مسار.",
  },
  {
    id: "creative-logic",
    icon: <img src={iconG5PortfolioBlue} alt="" className="w-8 h-8" />,
    title: "Creative Logic",
    titleAr: "المنطق الإبداعي",
    body: "Invent new ways to combine loops, variables, and operators into your own clever solutions.",
    bodyAr: "ابتكر طرقاً جديدة لدمج الحلقات والمتغيّرات والمعاملات في حلولك الذكية.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5PitchBlue} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "العرض الواثق",
    body: "Stand up, share your Minecraft project on Canva slides, and present like a pro.",
    bodyAr: "قف وشارك مشروعك في {{Minecraft}} عبر شرائح {{Canva}} وقدّمه باحتراف.",
  },
];

const MODULES_M2 = [
  {
    id: "g2m2-s1",
    badge: "Section 01 · Advanced Loops & Logic",
    badgeAr: "القسم 01 · الحلقات المتقدّمة والمنطق",
    title: "Advanced Loops & Logic",
    titleAr: "الحلقات المتقدّمة والمنطق",
    body: "Take control! Build conditional loops and master arithmetic and logical operators to make your agent think and navigate tricky nested loop challenges.",
    bodyAr: "تحكّم! ابنِ حلقات شرطية وأتقن المعاملات الحسابية والمنطقية لجعل وكيلك يفكّر ويتنقّل في تحدّيات الحلقات المتداخلة الصعبة.",
    skill: "Advanced Loops",
    lessons: [],
  },
  {
    id: "g2m2-s2",
    badge: "Section 02 · Variables & Functions",
    badgeAr: "القسم 02 · المتغيّرات والدوال",
    title: "Variables & Functions",
    titleAr: "المتغيّرات والدوال",
    body: "Code like a pro! Use variables to store data, explore different data types, and group your code into powerful, reusable functions.",
    bodyAr: "ابرمج كالمحترفين! استخدم المتغيّرات لتخزين البيانات، واستكشف أنواع البيانات المختلفة، واجمع شيفرتك في دوال قوية قابلة لإعادة الاستخدام.",
    skill: "Reusable Functions",
    lessons: [],
  },
  {
    id: "g2m2-s3",
    badge: "Section 03 · Debugging & AI",
    badgeAr: "القسم 03 · التصحيح والذكاء الاصطناعي",
    title: "Debugging & AI",
    titleAr: "التصحيح والذكاء الاصطناعي",
    body: "Squash those bugs! Discover the history of software bugs, learn to trace code step-by-step, and explore the basics of Artificial Intelligence in Minecraft.",
    bodyAr: "اقضِ على الأخطاء! اكتشف تاريخ أخطاء البرمجيات، وتعلّم تتبّع الشيفرة خطوة بخطوة، واستكشف أساسيات الذكاء الاصطناعي في {{Minecraft}}.",
    skill: "Debug & AI Basics",
    lessons: [],
  },
];


type ModuleMeta = { num: 1 | 2; short: string; full: string; fullAr: string };
const MODULE_NAV_ITEMS: ModuleMeta[] = [
  { num: 1, short: "M1", full: "Module 1 : Blocks Builders", fullAr: "الوحدة 1 : بنّاؤو الكتل" },
  { num: 2, short: "M2", full: "Module 2 : Space Mission", fullAr: "الوحدة 2 : مهمّة الفضاء" },
];

function ModuleNavToggle({
  activeModule,
  onSelect,
}: {
  activeModule: 1 | 2;
  onSelect: (n: 1 | 2) => void;
}) {
  const { lang } = useLang();
  return (
    <motion.div
      layout
      data-pdf-hide
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className="inline-flex items-center gap-2 rounded-full bg-card/90 backdrop-blur border border-[oklch(0.88_0.06_60)] p-1 shadow-pop mb-6"
    >
      {MODULE_NAV_ITEMS.map((m) => {
        const isActive = activeModule === m.num;
        const label = lang === "ar" ? m.fullAr : m.full;
        return (
          <motion.button
            key={m.num}
            type="button"
            onClick={() => onSelect(m.num)}
            layout
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            aria-label={label}
            aria-current={isActive ? "true" : undefined}
            className={
              "inline-flex items-center justify-center rounded-full whitespace-nowrap font-semibold text-sm text-accent-ink border border-[oklch(0.88_0.06_60)] bg-accent-soft overflow-hidden h-9 " +
              (isActive ? "px-3.5" : "w-9 px-0")
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isActive ? "full" : "short"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {isActive ? label : m.short}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        );
      })}
    </motion.div>
  );
}

function Grade2Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade2PageInner />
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

function Grade2PageInner() {
  const exportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const { lang } = useLang();
  const location = useLocation();
  const currentPath = location.pathname;
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [activeModule, setActiveModule] = useState<1 | 2>(1);

  const isClickScrollingRef = useRef(false);
  const clickScrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = [1, 2]
      .map((n) => document.getElementById(`module-${n}`))
      .filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrollingRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).id;
            if (id === "module-1") setActiveModule(1);
            else if (id === "module-2") setActiveModule(2);
          }
        }
      },
      { threshold: 0, rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const el = document.getElementById(hash);
      if (!el) return;
      isClickScrollingRef.current = true;
      if (clickScrollTimeoutRef.current) window.clearTimeout(clickScrollTimeoutRef.current);
      clickScrollTimeoutRef.current = window.setTimeout(() => {
        isClickScrollingRef.current = false;
      }, 900);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (hash === "module-2") setActiveModule(2);
      else if (hash === "module-1") setActiveModule(1);
    };
    const t = window.setTimeout(scrollToHash, 100);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  const scrollToModule = (n: 1 | 2) => {
    setActiveModule(n);
    isClickScrollingRef.current = true;
    if (clickScrollTimeoutRef.current) window.clearTimeout(clickScrollTimeoutRef.current);
    clickScrollTimeoutRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 900);
    const el = document.getElementById(`module-${n}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDownloadPdf = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    setProgress({ current: 0, total: 1 });
    try {
      await exportElementToPdf(
        exportRef.current,
        "grade-2-code-craft-curriculum.pdf",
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
        <GradePageTitle grade={2} />

        {[1, 2].map((moduleNum) => {
          const isM2 = moduleNum === 2;
          return (
          <section
            key={moduleNum}
            id={`module-${moduleNum}`}
            data-module-section
            className={
              "scroll-mt-24 " +
              (isM2
                ? "mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
                : "")
            }
            style={
              isM2
                ? {
                    background:
                      "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
                  }
                : undefined
            }
          >

        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <div className="flex justify-center lg:justify-start">
                <ModuleTag number={moduleNum as 1 | 2} name={isM2 ? "Space Mission" : "Blocks Builders"} nameAr={isM2 ? "مهمّة الفضاء" : "بنّاؤو الكتل"} lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                {isM2 ? (
                  <>
                    <EditableText id="g2m2-hero-title-1" as="span" defaultValue="Solve Minecraft Missions" valueAr="حلّ مهامّ {{Minecraft}}" className="block whitespace-nowrap text-foreground text-[28px] sm:text-5xl lg:text-6xl" />
                    <EditableText id="g2m2-hero-title-2" as="span" defaultValue="using Code." valueAr="بالشيفرة." className="block whitespace-nowrap text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </>
                ) : (
                  <>
                    <EditableText id="g2-hero-title-1" as="span" defaultValue={"Code to Craft"} valueAr={"برمج لتبني"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                    <EditableText id="g2-hero-title-2" as="span" defaultValue="in Minecraft" valueAr="في {{Minecraft}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </>
                )}
              </h1>
              <EditableText
                id={isM2 ? "g2m2-hero-body" : "g2-hero-body"}
                as="p"
                defaultValue={isM2 ? "Create smart programs that think and decide! Students build loops, use variables, and apply logical operators to guide their Minecraft agent through tricky adventures and fun coding challenges." : "Turn screen time into skill time! Students explore the foundations of Computer Science and use algorithms, loops, and conditionals to program agents and solve exciting coding challenges inside the Minecraft universe."}
                valueAr={isM2 ? "أنشئ برامج ذكية تفكّر وتقرّر! يبني الطلاب الحلقات ويستخدمون المتغيّرات ويطبّقون المعاملات المنطقية لقيادة وكيلهم في {{Minecraft}} عبر مغامرات صعبة وتحدّيات برمجية ممتعة." : "حوّل وقت الشاشة إلى وقت مهارة! يستكشف الطلاب أساسيات علم الحاسوب ويستخدمون الخوارزميات والحلقات والشروط لبرمجة الوكلاء وحلّ تحدّيات برمجية مثيرة داخل عالم {{Minecraft}}."}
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
                    id="g2-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  {isM2 ? (
                    <EditableText id="g2m2-hero-stat" as="span" defaultValue="3 sections · 12 lessons · Minecraft Education" valueAr="3 أقسام · 12 درساً · {{Minecraft Education}}" />
                  ) : (
                    <>
                      <EditableText id="g2-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                      <span aria-hidden>&nbsp;·&nbsp;</span>
                      <EditableText id="g2-hero-stat-2" as="span" defaultValue="Game-Based Learning" valueAr="تعلّم عبر الألعاب" />
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative inline-block w-full max-w-sm sm:max-w-md mx-auto">
                <EditableImage
                  id={isM2 ? "g2m2-hero-image" : "g2-hero-image"}
                  defaultSrc={isM2 ? g2M2HeroAsset : heroImg}
                  alt={isM2 ? "Grade 2 Space Mission hero" : "Grade 2 Code & Craft hero"}
                  width={1280}
                  height={960}
                  className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id={isM2 ? "g2m2-hero-badge-eyebrow" : "g2-hero-badge-eyebrow"}
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id={isM2 ? "g2m2-hero-badge-title" : "g2-hero-badge-title"}
                    as="div"
                    defaultValue={isM2 ? "Earth’s Moon & Mars" : "Minecraft Code Town"}
                    valueAr={isM2 ? "قمر الأرض والمرّيخ" : "بلدة {{Minecraft}} المبرمجة"}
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
                <EditableText id={isM2 ? "g2m2-outcomes-title-1" : "g2-outcomes-title-1"} as="span" defaultValue={isM2 ? "Four Learning Outcomes." : "Five Learning Outcomes."} valueAr={isM2 ? "أربع نتائج تعلّم." : "خمس نتائج تعلّم."} className="block" />
                <EditableText id={isM2 ? "g2m2-outcomes-title-2" : "g2-outcomes-title-2"} as="span" defaultValue="One confident coder." valueAr={isM2 ? "مبرمج واحد واثق." : "مبرمج واحد واثق."} className="block" />
              </h2>
              <EditableText
                id="g2-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills you'll use far beyond the classroom."
                valueAr="مهارات حقيقية وقابلة للنقل ستستخدمها بعيداً عن قاعة الدراسة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {(isM2 ? [
                {
                  icon: iconG5Logic,
                  id: "g2m2-outcome-1",
                  title: "Code Smart Mechanics",
                  titleAr: "برمج آليّات ذكية",
                  body: "Create programs that make decisions using logical operators and conditional loops (While & Repeat Until).",
                  bodyAr: "أنشئ برامج تتّخذ القرارات باستخدام المعاملات المنطقية والحلقات الشرطية ({{While}} و {{Repeat Until}}).",
                },
                {
                  icon: iconDatabase,
                  id: "g2m2-outcome-2",
                  title: "Manage Data",
                  titleAr: "أدِر البيانات",
                  body: "Understand variables and different data types to keep track of information like a real coder.",
                  bodyAr: "افهم المتغيّرات وأنواع البيانات المختلفة لتتبّع المعلومات كمبرمج حقيقي.",
                },
                {
                  icon: iconBug,
                  id: "g2m2-outcome-3",
                  title: "Debug & Trace",
                  titleAr: "صحّح وتتبّع",
                  body: "Learn the history of 'bugs' and master code tracing to identify and fix errors in complex scripts.",
                  bodyAr: "تعلّم تاريخ 'الأخطاء البرمجية' وأتقن تتبّع الشيفرة لتحديد الأخطاء وإصلاحها في السكربتات المعقّدة.",
                },
                {
                  icon: iconG5Pitch,
                  id: "g2m2-outcome-4",
                  title: "Present with Confidence",
                  titleAr: "قدّم بثقة",
                  body: "Explore the basics of AI in Minecraft, build a final project, and present it to an audience using Canva.",
                  bodyAr: "استكشف أساسيات الذكاء الاصطناعي في {{Minecraft}}، وابنِ مشروعاً نهائيّاً، وقدّمه للجمهور باستخدام {{Canva}}.",
                },
              ] : [
                {
                  icon: iconCodeXml,
                  id: "g2-outcome-1",
                  title: "Understand Computer Science",
                  titleAr: "افهم علم الحاسوب",
                  body: "Discover how computers work and explore the different fields of technology.",
                  bodyAr: "اكتشف كيف تعمل الحواسيب واستكشف مختلف مجالات التكنولوجيا.",
                },
                {
                  icon: iconBrick,
                  id: "g2-outcome-2",
                  title: "Master Algorithmic Thinking",
                  titleAr: "أتقن التفكير الخوارزمي",
                  body: "Learn to write clear algorithms and use sequencing to create structured programs.",
                  bodyAr: "تعلّم كتابة خوارزميات واضحة واستخدام التسلسل لإنشاء برامج منظّمة.",
                },
                {
                  icon: iconDatabase,
                  id: "g2-outcome-3",
                  title: "Control Program Flow",
                  titleAr: "تحكّم بتدفّق البرنامج",
                  body: "Apply events, loops, and conditionals to automate tasks inside Minecraft.",
                  bodyAr: "طبّق الأحداث والحلقات والشروط لأتمتة المهامّ داخل {{Minecraft}}.",
                },
                {
                  icon: iconController,
                  id: "g2-outcome-4",
                  title: "Solve Puzzles with Code",
                  titleAr: "حلّ الألغاز بالشيفرة",
                  body: "Program digital agents to navigate mazes, build structures, and complete space missions.",
                  bodyAr: "برمج الوكلاء الرقميين للتنقّل في المتاهات وبناء الهياكل وإكمال المهامّ الفضائية.",
                },
                {
                  icon: iconBug,
                  id: "g2-outcome-5",
                  title: "Hunt Down Bugs",
                  titleAr: "اصطد الأخطاء",
                  body: "Develop critical debugging techniques to identify and fix errors in broken code.",
                  bodyAr: "طوّر تقنيات تصحيح نقدية لتحديد الأخطاء وإصلاحها في الشيفرة المعطّلة.",
                },
              ]).map(({ icon, id, title, titleAr, body, bodyAr }) => (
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
                  id="g2-tools-title"
                  as="span"
                  defaultValue="Game-Based Tech Stack"
                  valueAr="منظومة تقنية قائمة على الألعاب"
                  className="block"
                />
              </h2>
              <EditableText
                id="g2-tools-body"
                as="p"
                defaultValue="Learn computer science through play in tools students already love."
                valueAr="تعلّم علم الحاسوب عبر اللعب في أدوات يحبّها الطلاب أصلاً."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
              {(isM2 ? [
                {
                  id: "g2m2-minecraft",
                  logo: logoMblock,
                  alt: "Minecraft Education Edition logo",
                  tint: "bg-primary-soft",
                  title: "Minecraft Education",
                  titleAr: "{{Minecraft Education}}",
                  body: "A game-based learning platform where students write code to control an agent, build structures, and solve interactive 3D missions.",
                  bodyAr: "منصّة تعلّم قائمة على الألعاب يكتب فيها الطلاب الشيفرة للتحكّم بوكيل وبناء الهياكل وحلّ مهامّ ثلاثية الأبعاد تفاعلية.",
                },
                {
                  id: "g2m2-canva",
                  logo: logoPython,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to introduce young students to visual communication, storytelling, and presentation building.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب الصغار بالتواصل البصري والسرد وبناء العروض التقديمية.",
                },
              ] : [
                {
                  id: "minecraft",
                  logo: logoMblock,
                  alt: "Minecraft Education Edition logo",
                  tint: "bg-primary-soft",
                  title: "Minecraft Education Edition",
                  titleAr: "{{Minecraft Education Edition}}",
                  body: "A game-based learning platform where students use block coding to control agents, alter the game world, and solve complex spatial puzzles.",
                  bodyAr: "منصّة تعلّم قائمة على الألعاب يستخدم فيها الطلاب البرمجة بالكتل للتحكّم بالوكلاء وتعديل عالم اللعبة وحلّ ألغاز مكانية معقّدة.",
                },
                {
                  id: "canva",
                  logo: logoPython,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to introduce young students to visual communication and presentation building.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب الصغار بالتواصل البصري وبناء العروض التقديمية.",
                },
              ]).map((t) => (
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
                      id={`g2-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g2-tool-${t.id}-body`}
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
                <EditableText id="g2-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g2-path-title-2" as="span" defaultValue="A Coded Space Mission At The End." valueAr="مشروع مبرمج في النهاية." className="block" />
              </h2>
              <EditableText
                id="g2-path-body"
                as="p"
                defaultValue="From your first algorithm to a fully coded Minecraft project."
                valueAr="من أوّل خوارزمية إلى مشروع {{Minecraft}} مبرمج بالكامل."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={isM2 ? MODULES_M2 : MODULES} images={isM2 ? [g2M2Module01, g2M2Module02, g2M2Module03] : [g2Module01, g2Module02, g2Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g2-skills-title"
                as="h2"
                defaultValue="More than just play."
                valueAr="أكثر من مجرّد لعب."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g2-skills-body"
                as="p"
                defaultValue="Every graduate leaves with sharp logic, sturdy resilience, and the soft skills to share their coded worlds."
                valueAr="كلّ خرّيج صفّ ثانٍ يغادر بمنطق حادّ ومرونة قوية ومهارات شخصية تؤهّله لمشاركة عوالمه المبرمجة."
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
                {(isM2 ? TECH_SKILLS_M2 : TECH_SKILLS).map((s) => (
                  <div
                    key={s.id}
                    className="bg-primary-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`${isM2 ? "g2m2" : "g2"}-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g2m2" : "g2"}-skill-${s.id}-body`}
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
                {(isM2 ? SOFT_SKILLS_M2 : SOFT_SKILLS_LIST).map((s) => (
                  <div
                    key={s.id}
                    className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`${isM2 ? "g2m2" : "g2"}-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g2m2" : "g2"}-softskill-${s.id}-body`}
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
                <EditableText id={isM2 ? "g2m2-capstone-title-1" : "g2-capstone-title-1"} as="span" defaultValue={isM2 ? "The Graduation Project" : "The Graduation Project"} valueAr={isM2 ? "مشروع التخرّج" : "مشروع التخرّج"} className="block" />
                <EditableText id={isM2 ? "g2m2-capstone-title-2" : "g2-capstone-title-2"} as="span" defaultValue={isM2 ? "Earth’s Moon & Mars" : "Minecraft Code Town."} valueAr={isM2 ? "قمر الأرض والمرّيخ" : "بلدة {{Minecraft}} المبرمجة."} className="block text-primary" />
              </h2>
              <EditableText
                id={isM2 ? "g2m2-capstone-body" : "g2-capstone-body"}
                as="p"
                defaultValue={isM2 ? "By the end of this module, every student programs their Minecraft Agent through 'The Experiment' using advanced logic, then presents their project on Canva." : "By the end of this course, every student programs their Minecraft Agent to construct, automate, and proudly present an entire coded town."}
                valueAr={isM2 ? "بنهاية هذه الوحدة، يبرمج كلّ طالب وكيله في {{Minecraft}} عبر مهمّة 'التجربة' باستخدام المنطق المتقدّم، ثم يقدّم مشروعه على {{Canva}}." : "بنهاية الكورس، يبرمج كلّ طالب وكيله في {{Minecraft}} لبناء وأتمتة وعرض بلدة مبرمجة كاملة بفخر."}
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = isM2 ? [
                {
                  id: "g2m2-p1",
                  title: "Earth’s Moon & Mars Space Mission",
                  titleAr: "مهمّة فضاء قمر الأرض والمرّيخ",
                  intro: "Students apply all their advanced logic to program a space mission in Minecraft! Using variables, loops, and functions, they guide their agent through 'The Experiment' mission.",
                  introAr: "يطبّق الطلاب كلّ منطقهم المتقدّم لبرمجة مهمّة فضائية في {{Minecraft}}! باستخدام المتغيّرات والحلقات والدوال، يقودون وكيلهم عبر مهمّة 'التجربة'.",
                  bullets: [
                    "Variables in Action: Track scores, lives, and game state in real time.",
                    "Reusable Functions: Break the mission into clean, reusable code blocks.",
                    "Conditional Loops: Keep the agent running until the mission succeeds.",
                  ],
                  bulletsAr: [
                    "المتغيّرات في العمل: تتبّع النقاط والأرواح وحالة اللعبة في الوقت الفعلي.",
                    "دوال قابلة لإعادة الاستخدام: قسّم المهمّة إلى كتل شيفرة نظيفة قابلة لإعادة الاستخدام.",
                    "الحلقات الشرطية: أبقِ الوكيل يعمل حتى تنجح المهمّة.",
                  ],
                  image: g2M2SpaceMissionAsset,
                  exportImage: marioPreviewStaticImg as string | undefined,
                  alt: "Earth's Moon & Mars space mission preview",
                },
                {
                  id: "g2m2-p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students use Canva to design visual slides, reflect on their Minecraft coding journey, and proudly present their project to parents.",
                  introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية، ويستعيدون رحلتهم البرمجية في {{Minecraft}}، ويقدّمون مشروعهم بفخر أمام الأهل.",
                  bullets: [
                    "Visual Slides: Design Canva slides that walk through the coding journey.",
                    "Coding Reflection: Highlight favorite moments and breakthroughs.",
                  ],
                  bulletsAr: [
                    "شرائح بصرية: صمّم شرائح {{Canva}} تستعرض الرحلة البرمجية.",
                    "تأمّل برمجي: أبرز اللحظات المفضّلة والإنجازات.",
                  ],
                  image: g2M2PitchImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their Minecraft project on stage",
                },
              ] : [
                {
                  id: "p1",
                  title: "Minecraft Code Town",
                  titleAr: "بلدة {{Minecraft}} المبرمجة",
                  intro: "Bring it all together! Students apply algorithms, loops, and conditionals to program their Minecraft Agent to automatically construct a structured, multi-building town from scratch.",
                  introAr: "اجمع كلّ شيء معاً! يطبّق الطلاب الخوارزميات والحلقات والشروط لبرمجة وكيل {{Minecraft}} لبناء بلدة منظّمة متعدّدة المباني من الصفر تلقائيّاً.",
                  bullets: [
                    "Smart Algorithms: Plan and sequence every step the Agent takes.",
                    "Automated Builds: Use loops to construct multiple buildings efficiently.",
                    "Conditional Logic: Let the Agent make decisions based on its surroundings.",
                  ],
                  bulletsAr: [
                    "خوارزميات ذكية: خطّط ورتّب كلّ خطوة يقوم بها الوكيل.",
                    "بناء آلي: استخدم الحلقات لبناء عدّة مبانٍ بكفاءة.",
                    "منطق شرطي: دع الوكيل يتّخذ قرارات بناءً على محيطه.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg as string | undefined,
                  alt: "Minecraft Code Town preview",
                },
                {
                  id: "p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students use Canva to design visual slides, reflect on their favorite coding moments, and proudly present their Code Town to parents.",
                  introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية، ويتأمّلون لحظاتهم البرمجية المفضّلة، ويقدّمون بفخر بلدتهم المبرمجة أمام الأهل.",
                  bullets: [
                    "Visual Slides: Design Canva slides that walk through the coding journey.",
                    "Coding Reflection: Highlight favorite moments and breakthroughs.",
                  ],
                  bulletsAr: [
                    "شرائح بصرية: صمّم شرائح {{Canva}} تروي رحلة البرمجة.",
                    "تأمّل برمجي: أبرز اللحظات المفضّلة ولحظات الاختراق.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their Code Town on stage",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g2-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g2-capstone-${p.id}-intro`}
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
                                id={`g2-capstone-${p.id}-b${i}`}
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
                            id={`g2-capstone-${p.id}-image`}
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

          </section>
          );
        })}

        {/* WHAT'S NEXT */}
        <section data-pdf-section="whats-next" className="hidden bg-primary-soft/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                <EditableText
                  id="g2-next-title-1"
                  as="span"
                  defaultValue="Level Up!"
                  valueAr="ارتقِ!"
                  className="block"
                />
                <EditableText
                  id="g2-next-title-2"
                  as="span"
                  defaultValue="Smarter Code, Bigger Missions"
                  valueAr="شيفرة أذكى، مهامّ أكبر"
                  className="block"
                />
              </h2>
              <EditableText
                id="g2-next-body"
                as="p"
                defaultValue="Where simple algorithms evolve into advanced game logic."
                valueAr="حيث تتطوّر الخوارزميات البسيطة إلى منطق ألعاب متقدّم."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  id: "n1",
                  step: "01",
                  title: "Conditional Loops",
                  titleAr: "الحلقات الشرطية",
                  body: "Combine loops with conditions to make programs that adapt and react.",
                  bodyAr: "ادمج الحلقات مع الشروط لإنشاء برامج تتكيّف وتتفاعل.",
                },
                {
                  id: "n2",
                  step: "02",
                  title: "Nested Loops",
                  titleAr: "الحلقات المتداخلة",
                  body: "Stack loops inside loops to build complex patterns and structures.",
                  bodyAr: "كدّس الحلقات داخل الحلقات لبناء أنماط وهياكل معقّدة.",
                },
                {
                  id: "n3",
                  step: "03",
                  title: "Code Variables",
                  titleAr: "متغيّرات الشيفرة",
                  body: "Store and update values to track scores, timers, and game state.",
                  bodyAr: "خزّن وحدّث القيم لتتبّع النقاط والموقّتات وحالة اللعبة.",
                },
                {
                  id: "n4",
                  step: "04",
                  title: "Advanced Missions",
                  titleAr: "مهامّ متقدّمة",
                  body: "Take on bigger, multi-step coding challenges with smart logic.",
                  bodyAr: "خض تحدّيات برمجية أكبر متعدّدة الخطوات بمنطق ذكي.",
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
                      id={`g2-next-${m.id}-title`}
                      as="h3"
                      defaultValue={m.title}
                      valueAr={m.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-3 leading-snug text-foreground"
                    />
                    <EditableText
                      id={`g2-next-${m.id}-body`}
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
            <div className="hidden mt-12 sm:mt-16 rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10 shadow-soft">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
                <div>
                  <EditableText
                    id="g2-sneak-title"
                    as="h3"
                    defaultValue="Earth’s Moon & Mars"
                    valueAr="Earth’s Moon & Mars"
                    className="text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.3] mb-4 text-primary"
                  />
                  <EditableText
                    id="g2-sneak-body"
                    as="p"
                    defaultValue="Get ready for a prehistoric adventure. Next semester, students combine variables and nested loops to code a dynamic dinosaur survival game featuring:"
                    valueAr="استعدّ لمغامرة ما قبل التاريخ. في الفصل القادم، يدمج الطلاب المتغيّرات والحلقات المتداخلة لبرمجة لعبة بقاء ديناصور ديناميكية تتضمّن:"
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-5"
                  />
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g2-sneak-bullet-1"
                        as="span"
                        defaultValue="Advanced Agent AI: Program smart agents that react to the player."
                        valueAr="ذكاء وكيل متقدّم: برمج وكلاء أذكياء يتفاعلون مع اللاعب."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g2-sneak-bullet-2"
                        as="span"
                        defaultValue="Dynamic Obstacles: Code obstacles that change as the game speeds up."
                        valueAr="عقبات ديناميكية: برمج عقبات تتغيّر مع تسارع اللعبة."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g2-sneak-bullet-3"
                        as="span"
                        defaultValue="Variable Tracking: Track scores, lives, and high scores in real time."
                        valueAr="تتبّع المتغيّرات: تتبّع النقاط والأرواح وأعلى النقاط لحظيّاً."
                        className="text-muted-foreground"
                      />
                    </li>
                  </ul>
                </div>

                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-primary-soft">
                  <EditableImage
                    id="g2-sneak-image"
                    defaultSrc={marioPreviewImg}
                    exportSrc={marioPreviewStaticImg}
                    alt="Earth’s Moon & Mars game preview"
                    className="!w-full !h-full block object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}
