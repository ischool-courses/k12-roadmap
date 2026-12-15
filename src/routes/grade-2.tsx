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
import heroImg from "@/assets/g2-hero-dance-party.webp";
import g2M2HeroAsset from "@/assets/g2-m2-garden-maze.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g2-capstone-dance-party.webp";
import fitmeAppStaticImg from "@/assets/g2-capstone-dance-party.webp";
import pitchStageImg from "@/assets/g2-pitch-v2.png";
import g2M2PitchImg from "@/assets/g2-m2-pitch.jpg";
import marioPreviewImg from "@/assets/g2-sneak.jpg";
import marioPreviewStaticImg from "@/assets/g2-sneak-static.webp";
import g2M2SpaceMissionAsset from "@/assets/g2-m2-garden-maze.webp";
import logoPython from "@/assets/g2-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
import logoMblock from "@/assets/g2-tool-1.webp";
import logoMakecode from "@/assets/logo-makecode.png";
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
          "Grade 2 Code & Craft journey: algorithms, loops, decisions and a first look at AI with Minecraft and Code.org, then build your own video games in MakeCode Arcade.",
      },
      { property: "og:title", content: "Grade 2 — Code & Craft" },
      {
        property: "og:description",
        content:
          "From Minecraft puzzles and an AI dance party to playable MakeCode Arcade games.",
      },
    ],
  }),
  component: Grade2Page,
});

const TECH_SKILLS = [
  {
    id: "algo",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Algorithms & Sequencing",
    titleAr: "الخوارزميات وتسلسل الأوامر",
    body: "Write step-by-step algorithms and put commands in the right order to complete tasks.",
    bodyAr: "اكتب خوارزميات خطوة بخطوة ورتّب الأوامر بالترتيب الصحيح لإنجاز المهام.",
  },
  {
    id: "control",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Events & Loops",
    titleAr: "الأحداث والحلقات التكرارية",
    body: "Use events, Repeat and Repeat Until loops to make characters react and move.",
    bodyAr: "استخدم الأحداث وحلقات {{Repeat}} و{{Repeat Until}} لتجعل الشخصيات تتفاعل وتتحرك.",
  },
  {
    id: "debug",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "IF–ELSE Decisions",
    titleAr: "القرارات باستخدام {{IF–ELSE}}",
    body: "Use conditions so programs choose between two different actions.",
    bodyAr: "استخدم الشروط لتختار البرامج بين فعلين مختلفين.",
  },
  {
    id: "game",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "AI & Prompts",
    titleAr: "الذكاء الاصطناعي والأوامر النصية",
    body: "Train an AI model with examples and write clear prompts to create with AI.",
    bodyAr: "درّب نموذج ذكاء اصطناعي بالأمثلة، واكتب أوامر واضحة لتبدع باستخدام الذكاء الاصطناعي.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "spatial",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Pattern Spotting",
    titleAr: "اكتشاف الأنماط",
    body: "Notice what repeats, find what is missing, and predict what comes next.",
    bodyAr: "لاحظ ما يتكرر، واكتشف الجزء الناقص، وتوقّع ما سيأتي بعد ذلك.",
  },
  {
    id: "reasoning",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Logical Reasoning",
    titleAr: "التفكير المنطقي",
    body: "Break problems into clear steps and follow the logic from start to finish.",
    bodyAr: "قسّم المشكلات إلى خطوات واضحة واتبع المنطق من البداية إلى النهاية.",
  },
  {
    id: "resilience",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Creativity with AI",
    titleAr: "الإبداع مع الذكاء الاصطناعي",
    body: "Turn your own ideas into dancers, music and moves with AI tools.",
    bodyAr: "حوّل أفكارك إلى راقصين وموسيقى وحركات باستخدام أدوات الذكاء الاصطناعي.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "العرض بثقة",
    body: "Design Canva slides and present what you learned to an audience.",
    bodyAr: "صمّم شرائح {{Canva}} وقدّم ما تعلمته أمام الجمهور بثقة.",
  },
];

const MODULES = [
  {
    id: "g2m1",
    badge: "Module 01 · Algorithms & Patterns",
    badgeAr: "الوحدة 01 · الخوارزميات والأنماط",
    title: "Algorithms & Patterns",
    titleAr: "الخوارزميات والأنماط",
    body: "Learn what an algorithm is and why the order of instructions matters. Discover how events make worlds interactive, then spot and build repeating patterns in Minecraft Designer.",
    bodyAr: "تعرّف على مفهوم الخوارزمية وأهمية ترتيب التعليمات. اكتشف كيف تجعل الأحداث العوالم الرقمية تفاعلية، ثم اكتشف الأنماط المتكررة وأنشئها في {{Minecraft Designer}}.",
    skill: "Algorithmic Thinking",
    lessons: [],
  },
  {
    id: "g2m2",
    badge: "Module 02 · Loops & Decisions",
    badgeAr: "الوحدة 02 · الحلقات والقرارات",
    title: "Loops & Decisions",
    titleAr: "الحلقات والقرارات",
    body: "Make programs shorter with Repeat loops, keep going with Repeat Until, then use IF and IF–ELSE conditions so characters choose between different actions.",
    bodyAr: "اجعل برامجك أقصر بحلقات {{Repeat}}، واستمر حتى تحقق الهدف بـ{{Repeat Until}}، ثم استخدم شروط {{IF}} و{{IF–ELSE}} لتختار الشخصيات بين أفعال مختلفة.",
    skill: "Control Flow",
    lessons: [],
  },
  {
    id: "g2m3",
    badge: "Module 03 · Meet AI & The Final Show",
    badgeAr: "الوحدة 03 · تعرّف على الذكاء الاصطناعي والعرض النهائي",
    title: "Meet AI & The Final Show",
    titleAr: "تعرّف على الذكاء الاصطناعي والعرض النهائي",
    body: "Discover how AI learns from training examples, write clear prompts to design an AI dance party, then present your work with Canva.",
    bodyAr: "اكتشف كيف يتعلم الذكاء الاصطناعي من أمثلة التدريب، واكتب أوامر واضحة لتصميم حفلة رقص بالذكاء الاصطناعي، ثم اعرض عملك باستخدام {{Canva}}.",
    skill: "Project Ownership",
    lessons: [],
  },
];

const TECH_SKILLS_M2 = [
  {
    id: "cond-loops",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Sprites & Variables",
    titleAr: "الكائنات والمتغيّرات",
    body: "Create sprites, store them in variables, and change their position and size.",
    bodyAr: "أنشئ الكائنات البرمجية، وخزّنها في متغيّرات، وغيّر مواقعها وأحجامها.",
  },
  {
    id: "variables",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Scores, Timers & Overlaps",
    titleAr: "النقاط والمؤقتات والتلامس",
    body: "Track scores and lives, run countdown timers, and react when sprites overlap.",
    bodyAr: "تتبّع النقاط ونقاط الحياة، وشغّل المؤقت التنازلي، واجعل اللعبة تتفاعل عند تلامس الكائنات.",
  },
  {
    id: "operators",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Game Loops & Randomness",
    titleAr: "حلقات اللعبة والعشوائية",
    body: "Use forever loops, random positions, projectiles and respawning to keep games moving.",
    bodyAr: "استخدم حلقات التكرار المستمر والمواقع العشوائية والمقذوفات وإعادة الظهور لتبقى اللعبة في حركة.",
  },
  {
    id: "tracing",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Tilemaps & Camera",
    titleAr: "خرائط المربعات والكاميرا",
    body: "Build maze worlds with tilemaps, walls and paths, and keep the player in view.",
    bodyAr: "ابنِ عوالم المتاهات بخرائط المربعات والجدران والمسارات، وأبقِ اللاعب ظاهرًا أثناء الحركة.",
  },
];

const SOFT_SKILLS_M2 = [
  {
    id: "algo-think",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Game Design Thinking",
    titleAr: "التفكير في تصميم الألعاب",
    body: "Plan a game's goal, rules and rewards so it is fun to play.",
    bodyAr: "خطّط لهدف اللعبة وقواعدها ومكافآتها لتكون ممتعة في اللعب.",
  },
  {
    id: "problem",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Problem Solving",
    titleAr: "حلّ المشكلات",
    body: "Test your game, find what is not working, and fix it step by step.",
    bodyAr: "اختبر لعبتك، واكتشف ما لا يعمل، وأصلحه خطوة بخطوة.",
  },
  {
    id: "creative-logic",
    icon: <img src={iconG5PortfolioBlue} alt="" className="w-8 h-8" />,
    title: "Creativity & Teamwork",
    titleAr: "الإبداع والعمل الجماعي",
    body: "Design your own sprites and worlds, and build two-player games with a partner.",
    bodyAr: "صمّم كائناتك وعوالمك الخاصة، وابنِ ألعابًا للاعبَين مع زميلك.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5PitchBlue} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "العرض بثقة",
    body: "Present your finished game to an audience with Canva slides.",
    bodyAr: "اعرض لعبتك المكتملة أمام الجمهور بشرائح {{Canva}}.",
  },
];

const MODULES_M2 = [
  {
    id: "g2m2-s1",
    badge: "Section 01 · Sprites, Scores & Motion",
    badgeAr: "القسم 01 · الكائنات والنقاط والحركة",
    title: "Sprites, Scores & Motion",
    titleAr: "الكائنات والنقاط والحركة",
    body: "Make a pixel card, meet sprites and variables, build a balloon game with scores and timers, then use forever loops and scrolling backgrounds for non-stop movement.",
    bodyAr: "صمّم بطاقة بكسل، وتعرّف على الكائنات والمتغيّرات، وابنِ لعبة بالون بالنقاط والمؤقت، ثم استخدم حلقات التكرار المستمر والخلفيات المتحركة لحركة لا تتوقف.",
    skill: "Sprites & Variables",
    lessons: [],
  },
  {
    id: "g2m2-s2",
    badge: "Section 02 · Randomness, Animation & Action",
    badgeAr: "القسم 02 · العشوائية والرسوم المتحركة والإثارة",
    title: "Randomness, Animation & Action",
    titleAr: "العشوائية والرسوم المتحركة والإثارة",
    body: "Add random positions, animation frames and sound effects, launch projectiles in a space shooter, and respawn obstacles to keep the game going.",
    bodyAr: "أضف المواقع العشوائية وإطارات الرسوم المتحركة والمؤثرات الصوتية، وأطلق المقذوفات في لعبة فضاء، وأعد ظهور العوائق لتستمر اللعبة.",
    skill: "Game Mechanics",
    lessons: [],
  },
  {
    id: "g2m2-s3",
    badge: "Section 03 · Multiplayer & Maze Worlds",
    badgeAr: "القسم 03 · اللعب الجماعي وعوالم المتاهات",
    title: "Multiplayer & Maze Worlds",
    titleAr: "اللعب الجماعي وعوالم المتاهات",
    body: "Build two-player games and a sword fight with life points, then use tilemaps and camera following to create a maze that players explore to reach the exit.",
    bodyAr: "ابنِ ألعابًا للاعبَين ومبارزة بالسيوف بنقاط الحياة، ثم استخدم خرائط المربعات وتتبّع الكاميرا لإنشاء متاهة يستكشفها اللاعبون حتى يصلوا إلى المخرج.",
    skill: "Tilemaps & Levels",
    lessons: [],
  },
];


type ModuleMeta = { num: 1 | 2; short: string; full: string; fullAr: string };
const MODULE_NAV_ITEMS: ModuleMeta[] = [
  { num: 1, short: "M1", full: "Module 1 : Code & Think", fullAr: "الوحدة 1 : برمج وفكّر" },
  { num: 2, short: "M2", full: "Module 2 : Game Makers", fullAr: "الوحدة 2 : صُنّاع الألعاب" },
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
                <ModuleTag number={moduleNum as 1 | 2} name={isM2 ? "Game Makers" : "Code & Think"} nameAr={isM2 ? "صُنّاع الألعاب" : "برمج وفكّر"} lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                {isM2 ? (
                  <>
                    <EditableText id="g2m2-hero-title-1" as="span" defaultValue="Build Your Own" valueAr="ابنِ ألعابك" className="block whitespace-nowrap text-foreground text-[28px] sm:text-5xl lg:text-6xl" />
                    <EditableText id="g2m2-hero-title-2" as="span" defaultValue="Video Games." valueAr="الخاصة." className="block whitespace-nowrap text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </>
                ) : (
                  <>
                    <EditableText id="g2-hero-title-1" as="span" defaultValue={"Code & Think"} valueAr={"برمج وفكّر"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                    <EditableText id="g2-hero-title-2" as="span" defaultValue="with Minecraft & AI" valueAr="مع {{Minecraft}} والذكاء الاصطناعي" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </>
                )}
              </h1>
              <EditableText
                id={isM2 ? "g2m2-hero-body" : "g2-hero-body"}
                as="p"
                defaultValue={isM2 ? "Students design and build their own video games in MakeCode Arcade. They create sprites and backgrounds, use variables, scores and timers, and add loops, randomness, animation, sound effects, projectiles and multiplayer controls. Finally, they use tilemaps to build maze worlds that players can explore." : "Students learn how computers follow step-by-step instructions through fun Minecraft and Code.org puzzles. They explore algorithms, sequencing, events, patterns, loops and IF–ELSE decisions to guide characters through digital worlds, then meet artificial intelligence and use prompts to create with AI."}
                valueAr={isM2 ? "يصمم الطلاب ألعاب الفيديو الخاصة بهم ويبنونها في {{MakeCode Arcade}}. ينشئون الكائنات والخلفيات، ويستخدمون المتغيّرات والنقاط والمؤقتات، ويضيفون الحلقات والعشوائية والرسوم المتحركة والمؤثرات الصوتية والمقذوفات وأدوات التحكم للاعبَين. وفي النهاية، يستخدمون خرائط المربعات لبناء عوالم متاهات يستكشفها اللاعبون." : "يتعلم الطلاب كيف تتبع الحواسيب التعليمات خطوة بخطوة من خلال ألغاز ممتعة في {{Minecraft}} و{{Code.org}}. يستكشفون الخوارزميات والتسلسل والأحداث والأنماط والحلقات وقرارات {{IF–ELSE}} لتوجيه الشخصيات في العوالم الرقمية، ثم يتعرّفون على الذكاء الاصطناعي ويستخدمون الأوامر النصية للإبداع به."}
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
                    <EditableText id="g2m2-hero-stat" as="span" defaultValue="3 sections · 12 lessons · MakeCode Arcade" valueAr="3 أقسام · 12 درساً · {{MakeCode Arcade}}" />
                  ) : (
                    <>
                      <EditableText id="g2-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                      <span aria-hidden>&nbsp;·&nbsp;</span>
                      <EditableText id="g2-hero-stat-2" as="span" defaultValue="Minecraft, Code.org & AI" valueAr="{{Minecraft}} و{{Code.org}} والذكاء الاصطناعي" />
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
                  alt={isM2 ? "Grade 2 Game Makers hero" : "AI Dance Party: a tiger dancer made with Mix & Move with AI"}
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
                    defaultValue={isM2 ? "Garden Maze Game" : "AI Dance Party"}
                    valueAr={isM2 ? "لعبة متاهة الحديقة" : "حفلة الرقص بالذكاء الاصطناعي"}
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
                  icon: iconController,
                  id: "g2m2-outcome-1",
                  title: "Create Sprites & Scenes",
                  titleAr: "أنشئ الكائنات والمشاهد",
                  body: "Design sprites and backgrounds, store them in variables, and control their position and size.",
                  bodyAr: "صمّم الكائنات والخلفيات، وخزّنها في متغيّرات، وتحكّم في مواقعها وأحجامها.",
                },
                {
                  icon: iconDatabase,
                  id: "g2m2-outcome-2",
                  title: "Keep Score & Time",
                  titleAr: "احسب النقاط والوقت",
                  body: "Use variables, scores, life points and countdown timers to make games interactive.",
                  bodyAr: "استخدم المتغيّرات والنقاط ونقاط الحياة والمؤقت التنازلي لتجعل الألعاب تفاعلية.",
                },
                {
                  icon: iconG5Logic,
                  id: "g2m2-outcome-3",
                  title: "Add Game Mechanics",
                  titleAr: "أضف آليات اللعب",
                  body: "Add forever loops, randomness, animation, sound effects, projectiles, respawning and two-player controls.",
                  bodyAr: "أضف حلقات التكرار المستمر والعشوائية والرسوم المتحركة والمؤثرات الصوتية والمقذوفات وإعادة الظهور وأدوات التحكم للاعبَين.",
                },
                {
                  icon: iconG5Pitch,
                  id: "g2m2-outcome-4",
                  title: "Build Maze Worlds",
                  titleAr: "ابنِ عوالم المتاهات",
                  body: "Use tilemaps, camera following and IF conditions to build a maze game, then present it with Canva.",
                  bodyAr: "استخدم خرائط المربعات وتتبّع الكاميرا وشروط {{IF}} لبناء لعبة متاهة، ثم اعرضها باستخدام {{Canva}}.",
                },
              ] : [
                {
                  icon: iconCodeXml,
                  id: "g2-outcome-1",
                  title: "Think in Algorithms",
                  titleAr: "فكّر بالخوارزميات",
                  body: "Write step-by-step algorithms and put commands in the right sequence to complete tasks.",
                  bodyAr: "اكتب خوارزميات خطوة بخطوة ورتّب الأوامر بالتسلسل الصحيح لإنجاز المهام.",
                },
                {
                  icon: iconBrick,
                  id: "g2-outcome-2",
                  title: "Spot Patterns & Loops",
                  titleAr: "اكتشف الأنماط والحلقات",
                  body: "Recognize repeating patterns and turn them into Repeat and Repeat Until loops.",
                  bodyAr: "تعرّف على الأنماط المتكررة وحوّلها إلى حلقات {{Repeat}} و{{Repeat Until}}.",
                },
                {
                  icon: iconDatabase,
                  id: "g2-outcome-3",
                  title: "React to Events",
                  titleAr: "تفاعل مع الأحداث",
                  body: "Use keyboard, mouse and button events to make digital worlds interactive.",
                  bodyAr: "استخدم أحداث لوحة المفاتيح والفأرة والأزرار لتجعل العوالم الرقمية تفاعلية.",
                },
                {
                  icon: iconController,
                  id: "g2-outcome-4",
                  title: "Make Decisions",
                  titleAr: "اتخذ القرارات",
                  body: "Use IF and IF–ELSE conditions so characters choose between different actions.",
                  bodyAr: "استخدم شروط {{IF}} و{{IF–ELSE}} لتختار الشخصيات بين أفعال مختلفة.",
                },
                {
                  icon: iconBug,
                  id: "g2-outcome-5",
                  title: "Meet & Train AI",
                  titleAr: "تعرّف على الذكاء الاصطناعي ودرّبه",
                  body: "Discover how AI learns from training examples and use clear prompts to create with AI.",
                  bodyAr: "اكتشف كيف يتعلم الذكاء الاصطناعي من أمثلة التدريب، واستخدم أوامر واضحة للإبداع به.",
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
                  logo: logoMakecode,
                  alt: "Microsoft MakeCode Arcade logo",
                  tint: "bg-primary-soft",
                  title: "MakeCode Arcade",
                  titleAr: "{{MakeCode Arcade}}",
                  body: "Microsoft's block-based game studio, where students create sprites, backgrounds and tilemaps, then code scores, timers, projectiles and multiplayer controls into playable retro games.",
                  bodyAr: "استوديو الألعاب من {{Microsoft}} القائم على البرمجة بالكتل، حيث ينشئ الطلاب الكائنات والخلفيات وخرائط المربعات، ثم يبرمجون النقاط والمؤقتات والمقذوفات وأدوات التحكم للاعبَين في ألعاب حقيقية قابلة للعب.",
                },
                {
                  id: "g2m2-canva",
                  logo: logoPython,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool students use to build slides and present their finished maze game to an audience.",
                  bodyAr: "أداة تصميم إبداعية يستخدمها الطلاب لإعداد الشرائح وعرض لعبة المتاهة المكتملة أمام الجمهور.",
                },
              ] : [
                {
                  id: "minecraft",
                  logo: logoMblock,
                  alt: "Minecraft Education Edition logo",
                  tint: "bg-primary-soft",
                  title: "Minecraft & Code.org",
                  titleAr: "{{Minecraft}} و{{Code.org}}",
                  body: "Game-based puzzles in Minecraft Designer and Code.org, where students order commands, use events, loops and IF–ELSE decisions, then build an AI dance party with Mix & Move with AI.",
                  bodyAr: "ألغاز قائمة على الألعاب في {{Minecraft Designer}} و{{Code.org}}، يرتّب فيها الطلاب الأوامر ويستخدمون الأحداث والحلقات وقرارات {{IF–ELSE}}، ثم يبنون حفلة رقص بالذكاء الاصطناعي باستخدام {{Mix & Move with AI}}.",
                },
                {
                  id: "canva",
                  logo: logoPython,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool students use to organize ideas with clear text and pictures and present what they learned during the semester.",
                  bodyAr: "أداة تصميم إبداعية يستخدمها الطلاب لتنظيم أفكارهم بنصوص واضحة وصور مناسبة، وعرض ما تعلموه خلال الفصل الدراسي.",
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
                <EditableText id="g2-path-title-1" as="span" defaultValue={isM2 ? "Three sections." : "Three modules."} valueAr={isM2 ? "ثلاثة أقسام." : "ثلاث وحدات."} className="block" />
                <EditableText id="g2-path-title-2" as="span" defaultValue={isM2 ? "A maze game at the end." : "An AI dance party at the end."} valueAr={isM2 ? "لعبة متاهة في النهاية." : "حفلة رقص بالذكاء الاصطناعي في النهاية."} className="block" />
              </h2>
              <EditableText
                id="g2-path-body"
                as="p"
                defaultValue={isM2 ? "From your first pixel card to a playable Garden Maze game." : "From your first algorithm to an AI-powered dance party."}
                valueAr={isM2 ? "من أول بطاقة بكسل إلى لعبة متاهة الحديقة القابلة للعب." : "من أول خوارزمية إلى حفلة رقص مدعومة بالذكاء الاصطناعي."}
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
                defaultValue="Every Grade 2 student leaves with clear logic, creative confidence, and the skills to share what they build."
                valueAr="كل طالب في الصف الثاني يغادر بمنطق واضح وثقة إبداعية ومهارات تمكّنه من مشاركة ما يبنيه."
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
                <EditableText id={isM2 ? "g2m2-capstone-title-2" : "g2-capstone-title-2"} as="span" defaultValue={isM2 ? "Garden Maze Game." : "AI Dance Party."} valueAr={isM2 ? "لعبة متاهة الحديقة." : "حفلة الرقص بالذكاء الاصطناعي."} className="block text-primary" />
              </h2>
              <EditableText
                id={isM2 ? "g2m2-capstone-body" : "g2-capstone-body"}
                as="p"
                defaultValue={isM2 ? "By the end of this module, every student builds a Garden Maze game in MakeCode Arcade, tests it, and presents it with Canva slides." : "By the end of this module, every student designs an AI-powered dance party with Mix & Move with AI and presents it to an audience."}
                valueAr={isM2 ? "بنهاية هذه الوحدة، يبني كل طالب لعبة متاهة الحديقة في {{MakeCode Arcade}}، ويختبرها، ثم يعرضها بشرائح {{Canva}}." : "بنهاية هذه الوحدة، يصمم كل طالب حفلة رقص مدعومة بالذكاء الاصطناعي باستخدام {{Mix & Move with AI}} ويعرضها أمام الجمهور."}
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = isM2 ? [
                {
                  id: "g2m2-p1",
                  title: "Garden Maze Game",
                  titleAr: "لعبة متاهة الحديقة",
                  intro: "Students build a Garden Maze game in which the player moves through paths, collects items, and reaches the exit.",
                  introAr: "يبني الطلاب لعبة متاهة الحديقة، يتحرك فيها اللاعب عبر المسارات ويجمع العناصر حتى يصل إلى المخرج.",
                  bullets: [
                    "Tilemap Worlds: Build the maze with tilemaps, walls and paths, and keep the player in view with camera following.",
                    "Collect & Score: Pick up items, update the score and play sound effects.",
                    "Reach the Exit: Use IF conditions to finish the game when the player reaches the EXIT.",
                  ],
                  bulletsAr: [
                    "عوالم خرائط المربعات: ابنِ المتاهة بخرائط المربعات والجدران والمسارات، وأبقِ اللاعب ظاهرًا بتتبّع الكاميرا.",
                    "اجمع النقاط: التقط العناصر، وحدّث النقاط، وشغّل المؤثرات الصوتية.",
                    "الوصول إلى المخرج: استخدم شروط {{IF}} لإنهاء اللعبة عندما يصل اللاعب إلى المخرج.",
                  ],
                  image: g2M2SpaceMissionAsset,
                  exportImage: g2M2SpaceMissionAsset as string | undefined,
                  alt: "Garden Maze game preview",
                },
                {
                  id: "g2m2-p2",
                  title: "Test & Present",
                  titleAr: "الاختبار والعرض",
                  intro: "Students test their game, fix what is not working, and present it with Canva slides.",
                  introAr: "يختبر الطلاب لعبتهم، ويصلحون ما لا يعمل، ثم يعرضونها بشرائح {{Canva}}.",
                  bullets: [
                    "Playtest: Check every path, item and the exit before sharing.",
                    "Canva Slides: Show how the game works and the coding behind it.",
                  ],
                  bulletsAr: [
                    "تجربة اللعب: تحقّق من كل مسار وعنصر ومن المخرج قبل المشاركة.",
                    "شرائح {{Canva}}: اعرض طريقة عمل اللعبة والبرمجة التي تقف خلفها.",
                  ],
                  image: g2M2PitchImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their game on stage",
                },
              ] : [
                {
                  id: "p1",
                  title: "Mix & Move AI Dance Party",
                  titleAr: "حفلة الرقص بالذكاء الاصطناعي {{Mix & Move}}",
                  intro: "Students design an AI-powered dance party using Mix & Move with AI. They write clear prompts to create dancers and music, and apply sequencing, loops and events to bring the scene to life.",
                  introAr: "يصمم الطلاب حفلة رقص مدعومة بالذكاء الاصطناعي باستخدام {{Mix & Move with AI}}. يكتبون أوامر واضحة لإنشاء الراقصين والموسيقى، ويطبّقون التسلسل والحلقات والأحداث لإضفاء الحيوية على المشهد.",
                  bullets: [
                    "Clear Prompts: Write detailed prompts that design a dancer and mix the music.",
                    "Sequencing & Loops: Put dance moves in order and repeat them.",
                    "Events: Make the party react to the player's actions.",
                  ],
                  bulletsAr: [
                    "أوامر واضحة: اكتب أوامر مفصّلة لتصميم الراقص ودمج الموسيقى.",
                    "التسلسل والحلقات: رتّب حركات الرقص وكرّرها.",
                    "الأحداث: اجعل الحفلة تتفاعل مع أفعال اللاعب.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg as string | undefined,
                  alt: "AI dance party: a tiger dancer generated from a student prompt in Mix & Move with AI",
                },
                {
                  id: "p2",
                  title: "Present & Celebrate",
                  titleAr: "اعرض إنجازاتك واحتفل بها",
                  intro: "Students learn what makes an effective presentation and use Canva to create slides that showcase what they learned during the semester, then present their work confidently to an audience.",
                  introAr: "يتعرّف الطلاب على عناصر العرض التقديمي الفعّال، ويستخدمون {{Canva}} لإنشاء شرائح تعرض ما تعلموه خلال الفصل الدراسي، ثم يقدّمون عملهم أمام الجمهور بثقة.",
                  bullets: [
                    "Visual Slides: Organize ideas with clear text and relevant pictures.",
                    "Confident Delivery: Present your project and explain how you built it.",
                  ],
                  bulletsAr: [
                    "شرائح بصرية: نظّم أفكارك بنصوص واضحة وصور مناسبة.",
                    "عرض واثق: قدّم مشروعك واشرح كيف بنيته.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their project on stage",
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
