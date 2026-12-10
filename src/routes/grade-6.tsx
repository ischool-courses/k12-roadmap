import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { ModuleTag } from "@/components/ModuleTag";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g6Module01 from "@/assets/g6-module-01.png";
import g6Module02 from "@/assets/g6-module-02.png";
import g6Module03 from "@/assets/g6-module-03.png";
import g6M2Section01 from "@/assets/g6-m2-section-01.png";
import g6M2Section02 from "@/assets/g6-m2-section-02.png";
import g6M2Section03 from "@/assets/g6-m2-section-03.png";
import { Download } from "lucide-react";
import heroImg from "@/assets/g6-hero.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import capstone1Asset from "@/assets/g6-capstone-1.webp";
const capstone1Img = capstone1Asset;
import capstone2Img from "@/assets/g6-capstone-2.webp";
import capstoneM2P1Asset from "@/assets/g6-m2-capstone-1.webp";
const capstoneM2P1Img = capstoneM2P1Asset;
import royalRunGifAsset from "@/assets/g6-m2-royal-run.webp";
import capstoneM2P2Asset from "@/assets/g6-m2-capstone-2.jpg";
const capstoneM2P2Img = capstoneM2P2Asset;
const royalRunGifImg = royalRunGifAsset;
import logoGodot from "@/assets/g6-tool-godot.png";
import logoGdscript from "@/assets/g6-tool-gdscript.webp";
import logoItch from "@/assets/g6-tool-itch.png";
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

export const Route = createFileRoute("/grade-6")({
  head: () => ({
    meta: [
      { title: "Grade 6 — Game Builders · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 6 Game Builders journey: master the Godot 4 engine and GDScript to build and publish 2D games to the web.",
      },
      { property: "og:title", content: "Grade 6 — Game Builders" },
      {
        property: "og:description",
        content:
          "Explore the Godot Game Engine — write GDScript, program 2D physics, and publish games to Itch.io.",
      },
    ],
  }),
  component: Grade6Page,
});

const TECH_SKILLS = [
  {
    id: "godot-node",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Godot Node System",
    titleAr: "نظام العقد في Godot",
    body: "Structure 2D scenes using Godot's professional Node and Scene hierarchy.",
    bodyAr: "نظّم المشاهد ثنائية الأبعاد باستخدام نظام العقد والمشاهد الاحترافي في {{Godot}}.",
  },
  {
    id: "gdscript-prog",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "GDScript Programming",
    titleAr: "برمجة GDScript",
    body: "Write raw GDScript code to control character movement, logic, and gameplay.",
    bodyAr: "اكتب كود {{GDScript}} للتحكّم في حركة الشخصيات والمنطق وآليات اللعب.",
  },
  {
    id: "physics-collisions",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Physics & Collisions",
    titleAr: "الفيزياء والاصطدامات",
    body: "Implement rigid bodies, gravity, friction, and collision shapes for realistic interactions.",
    bodyAr: "طبّق الأجسام الصلبة والجاذبية والاحتكاك وأشكال التصادم لتفاعلات واقعية.",
  },
  {
    id: "parallax",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Parallax Environments",
    titleAr: "بيئات Parallax",
    body: "Build infinite scrolling Parallax backgrounds that bring 2D worlds to life.",
    bodyAr: "ابنِ خلفيات {{Parallax}} لا نهائية تمنح العوالم ثنائية الأبعاد الحياة.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "game-design",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Game Design Process",
    titleAr: "عملية تصميم الألعاب",
    body: "Think like a game designer, from concept and mechanics to a polished playable build.",
    bodyAr: "فكّر كمصمّم ألعاب، من الفكرة والآليات إلى نسخة قابلة للّعب ومصقولة.",
  },
  {
    id: "logical-structure",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Logical Structuring",
    titleAr: "البنية المنطقية",
    body: "Break complex game features into clear, organized blocks of logic and scenes.",
    bodyAr: "قسّم ميزات اللعبة المعقّدة إلى كتل منطقية ومشاهد منظّمة وواضحة.",
  },
  {
    id: "debug",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Algorithmic Debugging",
    titleAr: "تصحيح الخوارزميات",
    body: "Read errors, trace logic step-by-step, and fix bugs the way real developers do.",
    bodyAr: "اقرأ الأخطاء وتتبّع المنطق خطوة بخطوة وأصلح الأخطاء كما يفعل المطوّرون الحقيقيون.",
  },
  {
    id: "publish",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Publishing",
    titleAr: "النشر الرقمي",
    body: "Learn the real-world workflow of exporting and shipping software to a live audience.",
    bodyAr: "تعلّم سير العمل الحقيقي لتصدير البرمجيات وإطلاقها لجمهور حيّ.",
  },
];

const MODULES = [
  {
    id: "g6m1",
    badge: "Module 01 · Game Design & Node Systems",
    badgeAr: "الوحدة 01 · تصميم الألعاب وأنظمة العقد",
    title: "Game Design & Node Systems",
    titleAr: "تصميم الألعاب وأنظمة العقد",
    body: "Dive into the Godot Engine. Master the Node system and write your first GDScript functions to move and animate a 2D character using coordinates and vectors.",
    bodyAr: "انغمس في محرّك {{Godot}}. أتقن نظام العقد واكتب أوّل دوال {{GDScript}} لتحريك شخصية ثنائية الأبعاد باستخدام الإحداثيات والمتجهات.",
    skill: "Node Systems",
    lessons: [],
  },
  {
    id: "g6m2",
    badge: "Module 02 · Physics, Environments & Logic",
    badgeAr: "الوحدة 02 · الفيزياء والبيئات والمنطق",
    title: "Physics, Environments & Logic",
    titleAr: "الفيزياء والبيئات والمنطق",
    body: "Build the world! Program infinite Parallax backgrounds, apply physical forces like gravity, and use Area2D nodes to detect collisions between the player and obstacles.",
    bodyAr: "ابنِ العالم! برمج خلفيات {{Parallax}} لا نهائية، وطبّق قوى فيزيائية مثل الجاذبية، واستخدم عقد {{Area2D}} للكشف عن التصادمات بين اللاعب والعقبات.",
    skill: "2D Physics",
    lessons: [],
  },
  {
    id: "g6m3",
    badge: "Module 03 · Game Flow & Indie Publishing",
    badgeAr: "الوحدة 03 · تدفّق اللعبة والنشر المستقل",
    title: "Game Flow & Indie Publishing",
    titleAr: "تدفّق اللعبة والنشر المستقل",
    body: "Finalize the game loop. Use arrays and randomization to spawn objects, code Game Over screens, and export your game to publish it live to the web.",
    bodyAr: "أنهِ حلقة اللعبة. استخدم المصفوفات والعشوائية لاستدعاء العناصر، وبرمج شاشات نهاية اللعبة، وصدّر لعبتك لنشرها على الويب مباشرة.",
    skill: "Indie Publishing",
    lessons: [],
  },
];

// ===== Module 2 datasets (Pixel Heroes) =====
const TECH_SKILLS_M2 = [
  {
    id: "advanced-gdscript",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Advanced GDScript Math",
    body: "Use vector math, direction, distance, and rotation to power projectiles, aim, and combat logic.",
  },
  {
    id: "enemy-ai",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Enemy Spawners & AI",
    body: "Build hostile enemy spawner systems and program dynamic collision and damage mechanics.",
  },
  {
    id: "tilemap",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "TileMap Worldbuilding",
    body: "Compose dynamic 2D levels with tile-based maps, killzones, pickups, and camera limits.",
  },
  {
    id: "gdd",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Game Design Documents (GDD)",
    body: "Structure professional Game Design Documents using Gemini AI to shape original game concepts.",
  },
];

const SOFT_SKILLS_LIST_M2 = [
  {
    id: "algorithmic-thinking",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Algorithmic Thinking",
    body: "Break complex gameplay challenges into clean, step-by-step logic before writing code.",
  },
  {
    id: "systems-design",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Systems Design",
    body: "Architect spawners, combat loops, and level systems that work together as one cohesive game.",
  },
  {
    id: "ai-prompting",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "AI Prompt Engineering",
    body: "Collaborate with Gemini AI through clear prompts to draft, refine, and structure ideas.",
  },
  {
    id: "digital-publishing",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Publishing",
    body: "Export, package, and publish polished playable builds to a live indie audience on Itch.io.",
  },
];

const MODULES_M2 = [
  {
    id: "g6m2s1",
    badge: "Section 01 · Combat & AI Systems",
    badgeAr: "القسم 01 · أنظمة القتال والذكاء الاصطناعي",
    title: "Combat & AI Systems",
    titleAr: "أنظمة القتال والذكاء الاصطناعي",
    body: "Master shooting mechanics using vector math! Program multi-directional projectiles, rotating bullets, and intelligent enemy spawners.",
    bodyAr: "أتقن ميكانيكا الإطلاق باستخدام رياضيات المتجهات! برمج مقذوفات متعدّدة الاتجاهات ورصاصات دوّارة ومولّدات أعداء ذكية.",
    skill: "Combat & AI",
    lessons: [],
  },
  {
    id: "g6m2s2",
    badge: "Section 02 · Dynamic Worldbuilding",
    badgeAr: "القسم 02 · بناء العوالم الديناميكية",
    title: "Dynamic Worldbuilding",
    titleAr: "بناء العوالم الديناميكية",
    body: "Build immersive levels using tiled backgrounds, dynamic platforms, and camera limits. Add danger with programmed Killzones and reward players with Pickups.",
    bodyAr: "ابنِ مستويات غامرة باستخدام خلفيات مبلّطة ومنصّات ديناميكية وحدود كاميرا. أضف الخطر بـ {{Killzones}} مبرمجة وكافئ اللاعبين بـ {{Pickups}}.",
    skill: "Worldbuilding",
    lessons: [],
  },
  {
    id: "g6m2s3",
    badge: "Section 03 · Polish, AI & Publishing",
    badgeAr: "القسم 03 · التلميع والذكاء الاصطناعي والنشر",
    title: "Polish, AI & Publishing",
    titleAr: "التلميع والذكاء الاصطناعي والنشر",
    body: "Bring your game to life with sound, particles, and the stomp mechanic. Use Gemini AI to draft a Game Design Document, then polish and deploy your game to Itch.io.",
    bodyAr: "أحيِ لعبتك بالصوت والجسيمات وميكانيكا الدوس. استخدم {{Gemini AI}} لصياغة وثيقة تصميم لعبة، ثمّ لمّع لعبتك وانشرها على {{Itch.io}}.",
    skill: "Polish & Publish",
    lessons: [],
  },
];

function Grade6Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade6PageInner />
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

type ModuleMeta = { num: 1 | 2; short: string; full: string; fullAr: string };
const MODULE_NAV_ITEMS: ModuleMeta[] = [
  { num: 1, short: "M1", full: "Module 1 : Game Studio", fullAr: "الوحدة 1 : استوديو الألعاب" },
  { num: 2, short: "M2", full: "Module 2 : Pixel Heroes", fullAr: "الوحدة 2 : أبطال البكسل" },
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

function Grade6PageInner() {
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
        "grade-6-game-builders-curriculum.pdf",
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
        <GradePageTitle grade={6} />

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
                <ModuleTag number={moduleNum as 1 | 2} name={isM2 ? "Pixel Heroes" : "Game Studio"} nameAr={isM2 ? "أبطال البكسل" : "استوديو الألعاب"} lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id={isM2 ? "g6m2-hero-title-1" : "g6-hero-title-1"} as="span" defaultValue={isM2 ? "Build 2D Game" : "Explore Godot"} valueAr={isM2 ? "ابنِ لعبة ثنائية الأبعاد" : "استكشف {{Godot}}"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id={isM2 ? "g6m2-hero-title-2" : "g6-hero-title-2"} as="span" defaultValue={isM2 ? "Using Godot." : "Game Engine"} valueAr={isM2 ? "باستخدام {{Godot}}." : "محرّك الألعاب"} className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id={isM2 ? "g6m2-hero-body" : "g6-hero-body"}
                as="p"
                defaultValue={isM2 ? "Advance into dynamic 2D game development. Students build on their Godot foundation by coding complex mechanics like multi-directional shooting, enemy spawners, damage systems, and dynamic platforming. They will conceptualize their own game using AI and publish their polished project to Itch.io." : "Step into professional game development! Students master the industry-standard Godot 4 Engine, writing raw GDScript code to build dynamic 2D worlds, control game physics, and publish their own interactive games to the web."}
                valueAr={isM2 ? "تقدّم إلى تطوير ألعاب ثنائية الأبعاد ديناميكية. يبني الطلاب على أساس {{Godot}} ببرمجة آليّات معقّدة كإطلاق النار متعدّد الاتجاهات، ومولّدات الأعداء، وأنظمة الضرر، وتصميم المنصّات الديناميكي. يتصوّرون لعبتهم الخاصّة باستخدام الذكاء الاصطناعي وينشرون مشروعهم المتقن على {{Itch.io}}." : "ادخل عالم تطوير الألعاب الاحترافي! يتقن الطلاب محرّك {{Godot 4}} المعياري في الصناعة، ويكتبون كود {{GDScript}} لبناء عوالم ثنائية الأبعاد ديناميكية والتحكّم في الفيزياء ونشر ألعابهم التفاعلية على الويب."}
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
                    id="g6-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id={isM2 ? "g6m2-hero-stat-1" : "g6-hero-stat-1"} as="span" defaultValue={isM2 ? "3 sections · 12 lessons" : "3 modules · 12 lessons"} valueAr={isM2 ? "3 أقسام · 12 درساً" : "3 وحدات · 12 درساً"} />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id={isM2 ? "g6m2-hero-stat-2" : "g6-hero-stat-2"} as="span" defaultValue={isM2 ? "Advanced 2D Mechanics" : "2D Game Development"} valueAr={isM2 ? "آليّات ثنائية الأبعاد متقدّمة" : "تطوير الألعاب ثنائية الأبعاد"} />
                </span>
              </div>
            </div>

            <div className="relative flex items-start justify-center">
              <div className={isM2 ? "relative inline-block w-full max-w-[360px] sm:max-w-md lg:max-w-lg mx-auto" : "relative w-full max-w-[360px] sm:max-w-md lg:max-w-lg mx-auto aspect-[3/2]"}>
                <EditableImage
                  id={isM2 ? "g6m2-hero-image" : "g6-hero-image"}
                  defaultSrc={isM2 ? capstoneM2P1Img : heroImg}
                  alt={isM2 ? "Grade 6 Pixel Heroes hero" : "Grade 6 Game Builders hero"}
                  width={1536}
                  height={1024}
                  className={isM2 ? "w-full h-auto object-contain rounded-2xl drop-shadow-2xl" : "w-full h-full object-contain rounded-2xl drop-shadow-2xl"}
                />


                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g6-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g6-hero-badge-title"
                    as="div"
                    defaultValue="Squirrel Endless Runner"
                    valueAr="لعبة السنجاب اللانهائية"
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
                <EditableText id="g6-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g6-outcomes-title-2" as="span" defaultValue="One Published Indie Game." valueAr="لعبة مستقلة منشورة واحدة." className="block" />
              </h2>
              <EditableText
                id="g6-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills that bridge game design, raw code, and indie publishing."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر تصميم الألعاب والكود الخام والنشر المستقل."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {(isM2 ? [
                {
                  icon: iconCodeXml,
                  id: "g6m2-outcome-1",
                  title: "Code Combat Mechanics",
                  titleAr: "برمج آليّات القتال",
                  body: "Program advanced shooting logic, calculating direction, distance, and vector math for moving projectiles.",
                  bodyAr: "برمج منطق إطلاق نار متقدّم، مع حساب الاتجاه والمسافة ورياضيّات المتّجهات للمقذوفات المتحرّكة.",
                },
                {
                  icon: iconBrick,
                  id: "g6m2-outcome-2",
                  title: "Engineer Enemy AI",
                  titleAr: "هندس ذكاء الأعداء",
                  body: "Build hostile enemy spawner systems and program dynamic collision and damage mechanics.",
                  bodyAr: "ابنِ أنظمة توليد أعداء عدائيين وبرمج آليّات تصادم وضرر ديناميكية.",
                },
                {
                  icon: iconDatabase,
                  id: "g6m2-outcome-3",
                  title: "Design Dynamic Worlds",
                  titleAr: "صمّم عوالم ديناميكية",
                  body: "Implement scrolling backgrounds, tile-based level design, killzones, and collectible pickups.",
                  bodyAr: "طبّق الخلفيات المتمرّرة، وتصميم المستويات القائم على البلاطات، ومناطق القتل، والعناصر القابلة للجمع.",
                },
                {
                  icon: iconController,
                  id: "g6m2-outcome-4",
                  title: "Publish & Pitch",
                  titleAr: "انشر واعرض",
                  body: "Conceptualize an original game using a Game Design Document (GDD) and deploy a polished project to Itch.io.",
                  bodyAr: "تصوّر لعبة أصلية باستخدام وثيقة تصميم اللعبة ({{GDD}}) وانشر مشروعاً متقناً على {{Itch.io}}.",
                },
              ] : [
                {
                  icon: iconCodeXml,
                  id: "g6-outcome-1",
                  title: "Master the Godot Engine",
                  titleAr: "أتقن محرّك Godot",
                  body: "Navigate the 2D workspace and structure projects using Godot's professional Node system.",
                  bodyAr: "تنقّل في مساحة العمل ثنائية الأبعاد ونظّم المشاريع باستخدام نظام العقد الاحترافي في {{Godot}}.",
                },
                {
                  icon: iconBrick,
                  id: "g6-outcome-2",
                  title: "Code Game Mechanics",
                  titleAr: "برمج آليات اللعب",
                  body: "Write raw GDScript to control game logic using variables, arrays, loops, and conditional statements.",
                  bodyAr: "اكتب كود {{GDScript}} للتحكّم في منطق اللعبة باستخدام المتغيّرات والمصفوفات والحلقات والجمل الشرطية.",
                },
                {
                  icon: iconDatabase,
                  id: "g6-outcome-3",
                  title: "Program 2D Physics",
                  titleAr: "برمج الفيزياء ثنائية الأبعاد",
                  body: "Implement rigid bodies, gravity, friction, and collision shapes for realistic world interactions.",
                  bodyAr: "طبّق الأجسام الصلبة والجاذبية والاحتكاك وأشكال التصادم لتفاعلات واقعية في العالم.",
                },
                {
                  icon: iconController,
                  id: "g6-outcome-4",
                  title: "Publish to the Web",
                  titleAr: "انشر على الويب",
                  body: "Export the final game build and launch it on a real-world indie developer platform.",
                  bodyAr: "صدّر النسخة النهائية من اللعبة وأطلقها على منصّة مطوّرين مستقلّين حقيقية.",
                },
              ]).map(({ icon, id, title, titleAr, body, bodyAr }) => (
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
                  id="g6-tools-title"
                  as="span"
                  defaultValue="Game Developer's Tech Stack"
                  valueAr="منظومة أدوات مطوّر الألعاب"
                  className="block"
                />
              </h2>
              <EditableText
                id="g6-tools-body"
                as="p"
                defaultValue="Learn game development through hands-on work with industry-standard engines and platforms."
                valueAr="تعلّم تطوير الألعاب عبر العمل التطبيقي بمحرّكات ومنصّات معيارية في الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
              {(isM2 ? [
                {
                  id: "godot-m2",
                  image: logoGodot,
                  alt: "Godot 4 Engine logo",
                  tint: "bg-primary-soft",
                  title: "Godot 4 Advanced Mechanics",
                  titleAr: "{{Godot 4}} للآليّات المتقدّمة",
                  body: "Mastering complex Nodes like Shaders, TileMaps, and Particles to build dynamic, interactive 2D worlds, platforms, and killzones.",
                  bodyAr: "إتقان العقد المعقّدة مثل {{Shaders}} و{{TileMaps}} و{{Particles}} لبناء عوالم ثنائية الأبعاد ديناميكية وتفاعلية، ومنصّات، ومناطق قتل.",
                },
                {
                  id: "gdscript-m2",
                  image: logoGdscript,
                  alt: "GDScript code illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "GDScript & AI Assistance",
                  titleAr: "{{GDScript}} ومساعدة الذكاء الاصطناعي",
                  body: "Writing advanced algorithmic logic for enemy AI, projectile math, and utilizing Gemini AI to draft professional Game Design Documents.",
                  bodyAr: "كتابة منطق خوارزمي متقدّم لذكاء الأعداء، ورياضيّات المقذوفات، واستخدام {{Gemini AI}} لصياغة وثائق تصميم ألعاب احترافية.",
                },
                {
                  id: "itch-m2",
                  image: logoItch,
                  alt: "Itch.io logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Itch.io",
                  titleAr: "{{Itch.io}}",
                  body: "A popular indie game hosting platform. Students will learn the real-world digital publishing process by exporting their final playable video games and launching them live to the public.",
                  bodyAr: "منصّة شهيرة لاستضافة ألعاب المطوّرين المستقلّين. يتعلّم الطلاب عملية النشر الرقمي الحقيقية بتصدير ألعابهم النهائية القابلة للعب وإطلاقها مباشرة للجمهور.",
                },
              ] : [
                {
                  id: "godot",
                  image: logoGodot,
                  alt: "Godot 4 Engine logo",
                  tint: "bg-primary-soft",
                  title: "Godot 4 Engine",
                  titleAr: "{{Godot 4}}",
                  body: "A powerful, industry-standard game engine used by indie developers worldwide. Students master its unique Node and Scene system to build 2D environments.",
                  bodyAr: "محرّك ألعاب قويّ ومعياري يستخدمه المطوّرون المستقلّون حول العالم. يتقن الطلاب نظام العقد والمشاهد الفريد لبناء بيئات ثنائية الأبعاد.",
                },
                {
                  id: "gdscript",
                  image: logoGdscript,
                  alt: "GDScript code illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "GDScript",
                  titleAr: "{{GDScript}}",
                  body: "A high-level, Python-like programming language built specifically for Godot. Students write raw code to control character movement, logic, and physics.",
                  bodyAr: "لغة برمجة عالية المستوى تشبه بايثون ومصمّمة خصّيصاً لـ {{Godot}}. يكتب الطلاب كوداً للتحكّم في حركة الشخصيات والمنطق والفيزياء.",
                },
                {
                  id: "itch",
                  image: logoItch,
                  alt: "Itch.io logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Itch.io",
                  titleAr: "{{Itch.io}}",
                  body: "A popular indie game hosting platform. Students will learn the real-world digital publishing process by exporting their final playable video games and launching them live to the public on their own developer accounts.",
                  bodyAr: "منصّة شهيرة لاستضافة ألعاب المطوّرين المستقلّين. يتعلّم الطلاب عملية النشر الرقمي الحقيقية بتصدير ألعابهم وإطلاقها مباشرة للجمهور عبر حساباتهم الخاصّة كمطوّرين.",
                },
              ]).map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <EditableImage
                      id={`g6-tool-${t.id}-img`}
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
                      id={`g6-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g6-tool-${t.id}-body`}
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
                <EditableText id="g6-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g6-path-title-2" as="span" defaultValue="A published 2D game at the end." valueAr="لعبة ثنائية الأبعاد منشورة في النهاية." className="block" />
              </h2>
              <EditableText
                id="g6-path-body"
                as="p"
                defaultValue="From your first Godot node to a playable 2D game published live on Itch.io."
                valueAr="من أوّل عقدة في {{Godot}} إلى لعبة ثنائية الأبعاد قابلة للّعب ومنشورة على {{Itch.io}}."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={isM2 ? MODULES_M2 : MODULES} images={isM2 ? [g6M2Section01, g6M2Section02, g6M2Section03] : [g6Module01, g6Module02, g6Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g6-skills-title"
                as="h2"
                defaultValue="More than just code."
                valueAr="أكثر من مجرّد كود."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g6-skills-body"
                as="p"
                defaultValue="Every graduate leaves with applied game development skills, logical thinking, and the soft skills to ship and present their work like a real indie developer."
                valueAr="كلّ خرّيج صفّ سادس يغادر بمهارات تطوير ألعاب تطبيقية وتفكير منطقي ومهارات شخصية تؤهّله لإطلاق وعرض عمله كمطوّر مستقلّ حقيقي."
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
                      id={`${isM2 ? "g6m2" : "g6"}-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={(s as { titleAr?: string }).titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g6m2" : "g6"}-skill-${s.id}-body`}
                      as="p"
                      defaultValue={s.body}
                      valueAr={(s as { bodyAr?: string }).bodyAr}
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
                {(isM2 ? SOFT_SKILLS_LIST_M2 : SOFT_SKILLS_LIST).map((s) => (
                  <div
                    key={s.id}
                    className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`${isM2 ? "g6m2" : "g6"}-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={(s as { titleAr?: string }).titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g6m2" : "g6"}-softskill-${s.id}-body`}
                      as="p"
                      defaultValue={s.body}
                      valueAr={(s as { bodyAr?: string }).bodyAr}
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
                <EditableText id={isM2 ? "g6m2-capstone-title-1" : "g6-capstone-title-1"} as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id={isM2 ? "g6m2-capstone-title-2" : "g6-capstone-title-2"} as="span" defaultValue={isM2 ? "Royal Run." : "Royal Run"} valueAr={isM2 ? "لعبة {{Royal Run}}." : "لعبة {{Royal Run}}."} className="block text-primary" />
              </h2>
              <EditableText
                id={isM2 ? "g6m2-capstone-body" : "g6-capstone-body"}
                as="p"
                defaultValue={isM2 ? "By the end of this module, every student engineers a 2D action-platformer with combat, publishes it live on Itch.io, and pitches it with a professional Game Design Document." : "By the end of this course, every student builds, exports, and proudly publishes a fully playable 2D game to their own Itch.io developer account."}
                valueAr={isM2 ? "بنهاية هذه الوحدة، يهندس كلّ طالب لعبة منصّات وقتال ثنائية الأبعاد، وينشرها مباشرة على {{Itch.io}}، ويقدّمها مع وثيقة تصميم لعبة احترافية." : "بنهاية الكورس، يبني كلّ طالب لعبة ثنائية الأبعاد قابلة للّعب بالكامل ويصدّرها وينشرها بفخر على حسابه الخاصّ كمطوّر على {{Itch.io}}."}
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = isM2 ? [
                {
                  id: "m2-p1",
                  title: "Royal Run 2D Platformer",
                  titleAr: "لعبة منصّات {{Royal Run}} ثنائية الأبعاد",
                  intro: "Students engineer a complete 2D action-platformer. Players navigate dynamic levels, utilize stomp and shooting mechanics against spawned enemies, collect pickups, and manage health UI.",
                  introAr: "يهندس الطلاب لعبة منصّات وحركة ثنائية الأبعاد متكاملة. يتنقّل اللاعبون عبر مستويات ديناميكية، ويستخدمون آليّات الدوس وإطلاق النار ضدّ الأعداء المولّدين، ويجمعون العناصر، ويديرون واجهة الصحّة.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: royalRunGifImg,
                  exportImage: undefined as string | undefined,
                  alt: "Royal Run 2D platformer preview",
                },
                {
                  id: "m2-p2",
                  title: "GDD & Itch.io Launch",
                  titleAr: "وثيقة تصميم اللعبة وإطلاق {{Itch.io}}",
                  intro: "Students utilize Gemini AI to structure a professional Game Design Document, polish their 'Royal Run' game, and publish it live to their Itch.io portfolio.",
                  introAr: "يستخدم الطلاب {{Gemini AI}} لهيكلة وثيقة تصميم لعبة احترافية، وتلميع لعبتهم '{{Royal Run}}'، ونشرها مباشرة على معرض أعمالهم في {{Itch.io}}.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: capstoneM2P2Img,
                  exportImage: undefined as string | undefined,
                  alt: "Student publishing their game on Itch.io with GDD",
                },
              ] : [
                {
                  id: "p1",
                  title: "Squirrel in Jungle Endless Runner",
                  titleAr: "لعبة السنجاب في الغابة اللانهائية",
                  intro: "Students deploy their GDScript skills to build a highly engaging endless runner game, featuring real-time collision detection, infinite scrolling backgrounds, and a dynamic score tracker.",
                  introAr: "يوظّف الطلاب مهاراتهم في {{GDScript}} لبناء لعبة جري لا نهائية ممتعة، تتضمّن كشف اصطدام لحظي وخلفيات لا نهائية متمرّرة ومتعقّب نقاط ديناميكي.",
                  bullets: [
                    "Real-Time Collisions: Detect obstacles and reward pickups using Area2D nodes.",
                    "Infinite Parallax World: Build layered scrolling backgrounds that feel limitless.",
                    "Dynamic Score Tracker: Code a live UI that rewards skill and reaction time.",
                  ],
                  bulletsAr: [
                    "اصطدامات لحظية: اكشف العقبات والمكافآت باستخدام عقد {{Area2D}}.",
                    "عالم Parallax لا نهائي: ابنِ خلفيات متعدّدة الطبقات تبدو بلا حدود.",
                    "متعقّب نقاط ديناميكي: برمج واجهة حيّة تكافئ المهارة وسرعة ردّ الفعل.",
                  ],
                  image: capstone1Img,
                  exportImage: undefined as string | undefined,
                  alt: "Squirrel endless runner game preview",
                },
                {
                  id: "p2",
                  title: "Itch.io Launch & Pitch",
                  titleAr: "إطلاق Itch.io والعرض",
                  intro: "Step into the indie game industry. Students export their final build, publish it live to an Itch.io developer account, and present their game to their parents.",
                  introAr: "اخطُ نحو صناعة الألعاب المستقلّة. يصدّر الطلاب النسخة النهائية، وينشرونها مباشرة على حساب مطوّر على {{Itch.io}}، ويقدّمون لعبتهم لأهاليهم.",
                  bullets: [
                    "Itch.io Publishing: Export the web build and ship it live on a real developer account.",
                    "Parent Showcase: Walk an audience through your game's mechanics and code journey.",
                  ],
                  bulletsAr: [
                    "النشر على {{Itch.io}}: صدّر نسخة الويب وأطلقها مباشرة على حساب مطوّر حقيقي.",
                    "عرض للأهل: اشرح للجمهور آليات لعبتك ورحلة الكود.",
                  ],
                  image: capstone2Img,
                  exportImage: undefined as string | undefined,
                  alt: "Student launching their game on Itch.io",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g6-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g6-capstone-${p.id}-intro`}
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
                                id={`g6-capstone-${p.id}-b${i}`}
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
                          id={`g6-capstone-${p.id}-image`}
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
        );
        })}
      </main>
    </>
  );
}
