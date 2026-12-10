import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { ModuleTag } from "@/components/ModuleTag";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g9Module01 from "@/assets/g11-module-01.webp";
import g9Module02 from "@/assets/g11-module-02.webp";
import g9Module03 from "@/assets/g11-module-03.webp";
import { Download } from "lucide-react";
import heroImg from "@/assets/g11-hero.webp";
import g11M2HeroAsset from "@/assets/g11-m2-capstone.webp";
const g11M2HeroImg = g11M2HeroAsset;
import g11M2WebglAsset from "@/assets/g11-m2-webgl-logo.png";
const g11M2WebglImg = g11M2WebglAsset;
import g11M2Section01 from "@/assets/g11-m2-section-01.webp";
import g11M2Section02 from "@/assets/g11-m2-section-02.webp";
import g11M2Section03 from "@/assets/g11-m2-section-03.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppAsset from "@/assets/g11-ar-maze-runner.webp";
import fitmeAppStaticImg from "@/assets/g4-capstone-1-static.webp";
import pitchStageImg from "@/assets/g11-capstone-linkedin.png";
import g11M2ZombieRushAsset from "@/assets/zombie-rush.webp";
const g11M2ZombieRushImg = g11M2ZombieRushAsset;
import g11M2WebglLaunchAsset from "@/assets/g11-m2-webgl-launch.jpg";
const g11M2WebglLaunchImg = g11M2WebglLaunchAsset;
const fitmeAppImg = fitmeAppAsset;
import logoVscodeGithub from "@/assets/g11-tool-1.png";
import logoBootstrap from "@/assets/g11-tool-3.webp";
import htmlCssImg from "@/assets/g11-tool-2.webp";
import logoLinkedin from "@/assets/g11-tool-linkedin.png";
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
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { GradeNavDesktopItem, GradeNavMobileItem } from "@/components/GradeNavItem";

export const Route = createFileRoute("/grade-11")({
  head: () => ({
    meta: [
      { title: "Grade 11 — 3D Game Creators · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 11 3D Game Creators journey: master Unity, C#, and Vuforia AR to develop interactive Augmented Reality mobile games.",
      },
      { property: "og:title", content: "Grade 11 — 3D Game Creators" },
      {
        property: "og:description",
        content:
          "Develop an AR Game with Unity — master Unity Engine, C# programming, and Vuforia AR to build 3D worlds and mobile AR experiences.",
      },
    ],
  }),
  component: Grade11Page,
});

const TECH_SKILLS = [
  {
    id: "unity-world",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Unity 3D World Building",
    titleAr: "بناء عوالم {{Unity 3D}}",
    body: "Design 3D levels inside the Unity editor, manage perspective cameras, and assemble worlds with reusable Prefabs.",
    bodyAr: "صمّم مستويات ثلاثية الأبعاد داخل محرر {{Unity}}، وأدر كاميرات المنظور، وركّب عوالم باستخدام {{Prefabs}} قابلة لإعادة الاستخدام.",
  },
  {
    id: "csharp-oop",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "C# Object-Oriented Logic",
    titleAr: "منطق كائني التوجّه بـ {{C#}}",
    body: "Write professional C# scripts using variables, functions, and the Start/Update loops to control real game logic.",
    bodyAr: "اكتب سكربتات {{C#}} احترافية باستخدام المتغيّرات والدوال وحلقات {{Start/Update}} للتحكّم بمنطق اللعبة الحقيقي.",
  },
  {
    id: "physics-collision",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Physics & Collision Mapping",
    titleAr: "الفيزياء وخرائط التصادم",
    body: "Apply rigidbodies, forces, and trigger events to build realistic physics interactions inside your games.",
    bodyAr: "طبّق {{rigidbodies}} والقوى وأحداث التشغيل لبناء تفاعلات فيزيائية واقعية داخل ألعابك.",
  },
  {
    id: "mobile-ar",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Mobile AR Deployment",
    titleAr: "نشر الواقع المعزّز للموبايل",
    body: "Use Vuforia AR Camera and Image Targets to deploy your 3D games as live Augmented Reality experiences on mobile.",
    bodyAr: "استخدم كاميرا {{Vuforia AR}} و{{Image Targets}} لنشر ألعابك ثلاثية الأبعاد كتجارب واقع معزّز مباشرة على الموبايل.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "spatial-reasoning",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "3D Spatial Reasoning",
    titleAr: "التفكير المكاني ثلاثي الأبعاد",
    body: "Visualize and manipulate objects across XYZ axes to build worlds that make sense from every angle.",
    bodyAr: "تخيّل وتلاعب بالكائنات عبر محاور {{XYZ}} لبناء عوالم منطقية من كلّ زاوية.",
  },
  {
    id: "algorithmic-troubleshooting",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Algorithmic Troubleshooting",
    titleAr: "استكشاف الأخطاء الخوارزمي",
    body: "Trace bugs through complex game logic and resolve issues with structured, step-by-step problem solving.",
    bodyAr: "تتبّع الأخطاء عبر منطق الألعاب المعقّد وحلّها بأسلوب منظّم خطوة بخطوة.",
  },
  {
    id: "project-architecture",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Project Architecture",
    titleAr: "هندسة المشروع",
    body: "Plan game systems, scenes, and assets before writing code, the foundation of professional game development.",
    bodyAr: "خطّط لأنظمة اللعبة والمشاهد والأصول قبل كتابة الكود — أساس تطوير الألعاب الاحترافي.",
  },
  {
    id: "tech-pitching",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Technical Pitching",
    titleAr: "العرض التقني",
    body: "Confidently present technical work, walking audiences through code, mechanics, and design decisions.",
    bodyAr: "اعرض عملك التقني بثقة، وأرشد الجمهور خلال الكود والميكانيكا وقرارات التصميم.",
  },
];

const MODULES = [
  {
    id: "g11m1",
    badge: "Module 01 · Unity 3D & World Building",
    badgeAr: "الوحدة 01 · {{Unity 3D}} وبناء العوالم",
    title: "Unity 3D & World Building",
    titleAr: "{{Unity 3D}} وبناء العوالم",
    body: "Dive into the Unity Engine! Learn to manipulate perspective cameras, apply textures, and design your very first 3D levels using reusable Prefabs.",
    bodyAr: "ادخل إلى محرّك {{Unity}}! تعلّم التحكّم بكاميرات المنظور وتطبيق {{textures}} وتصميم أوّل مستوياتك ثلاثية الأبعاد باستخدام {{Prefabs}} قابلة لإعادة الاستخدام.",
    skill: "3D World Building",
    lessons: [],
  },
  {
    id: "g11m2",
    badge: "Module 02 · C# Scripting & Physics Mechanics",
    badgeAr: "الوحدة 02 · برمجة {{C#}} والميكانيكا الفيزيائية",
    title: "C# Scripting & Physics Mechanics",
    titleAr: "برمجة {{C#}} والميكانيكا الفيزيائية",
    body: "The core of game logic. Write C# programming to control player input, then implement Unity's physics engine to handle forces and collision events.",
    bodyAr: "جوهر منطق اللعبة. اكتب برمجة {{C#}} للتحكّم بمدخلات اللاعب، ثمّ نفّذ محرّك الفيزياء في {{Unity}} للتعامل مع القوى وأحداث التصادم.",
    skill: "C# & Physics",
    lessons: [],
  },
  {
    id: "g11m3",
    badge: "Module 03 · UI, AR Integration & Mobile Builds",
    badgeAr: "الوحدة 03 · واجهات المستخدم وتكامل الواقع المعزّز وإصدارات الموبايل",
    title: "UI, AR Integration & Mobile Builds",
    titleAr: "واجهات المستخدم وتكامل الواقع المعزّز وإصدارات الموبايل",
    body: "Build User Interfaces to track scores. Finally, utilize Vuforia to project your 3D game into the real world using Augmented Reality on a mobile device.",
    bodyAr: "ابنِ واجهات المستخدم لتتبّع النقاط. وأخيراً، استخدم {{Vuforia}} لإسقاط لعبتك ثلاثية الأبعاد في العالم الحقيقي عبر الواقع المعزّز على جهاز محمول.",
    skill: "AR & Mobile",
    lessons: [],
  },
];

// ===== Module 2 datasets (The Last Stand) =====
const TECH_SKILLS_M2 = [
  {
    id: "oop-csharp",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Object-Oriented C#",
    titleAr: "البرمجة الكائنية بـ {{C#}}",
    body: "Write scalable, professional C# using Classes, Objects, Inheritance, and structured data like Arrays.",
    bodyAr: "اكتب كود {{C#}} احترافياً وقابلاً للتوسّع باستخدام الفئات والكائنات والوراثة وبيانات منظّمة كالمصفوفات.",
  },
  {
    id: "navmesh-ai",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "NavMesh AI",
    titleAr: "ذكاء {{NavMesh}}",
    body: "Bake Unity Navigation Meshes and program smart NPC agents that track, chase, and react to the player.",
    bodyAr: "أنشئ شبكات ملاحة {{Unity}} وبرمج شخصيات ذكية تتعقّب اللاعب وتطارده وتتفاعل معه.",
  },
  {
    id: "cinemachine-particles",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Cinemachine & Particles",
    titleAr: "{{Cinemachine}} والجسيمات",
    body: "Create cinematic camera moves and dynamic particle effects to add professional polish to your game.",
    bodyAr: "أنشئ حركات كاميرا سينمائية ومؤثّرات جسيمات ديناميكية لإضفاء لمسة احترافية على لعبتك.",
  },
  {
    id: "webgl-deploy",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "WebGL Deployment",
    titleAr: "النشر عبر {{WebGL}}",
    body: "Export your final 3D game to WebGL and publish it on Itch.io so anyone can play it in the browser.",
    bodyAr: "صدّر لعبتك ثلاثية الأبعاد إلى {{WebGL}} وانشرها على {{Itch.io}} ليلعبها الجميع في المتصفّح.",
  },
];

const SOFT_SKILLS_LIST_M2 = [
  {
    id: "systems-architecture",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Systems Architecture",
    titleAr: "هندسة الأنظمة",
    body: "Plan complex game systems, scenes, and class hierarchies before writing a single line of code.",
    bodyAr: "خطّط لأنظمة الألعاب المعقّدة والمشاهد وتسلسل الفئات قبل كتابة سطر برمجي واحد.",
  },
  {
    id: "algorithmic-logic",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Algorithmic Logic",
    titleAr: "المنطق الخوارزمي",
    body: "Break gameplay challenges into algorithms, then translate them into clean, testable C# logic.",
    bodyAr: "قسّم تحدّيات اللعب إلى خوارزميات ثم ترجمها إلى منطق {{C#}} نظيف وقابل للاختبار.",
  },
  {
    id: "visual-polish",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Visual Polish",
    titleAr: "اللمسات البصرية",
    body: "Layer cinematics, particles, and UI feedback to elevate a working prototype into a finished product.",
    bodyAr: "ادمج المشاهد السينمائية والجسيمات وتغذية الواجهة الراجعة لترقّي بنموذج أوّلي إلى منتج نهائي.",
  },
  {
    id: "digital-publishing",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Publishing",
    titleAr: "النشر الرقمي",
    body: "Export, package, and publish playable builds online with a professional portfolio presence.",
    bodyAr: "صدّر وحزّم وانشر نسخاً قابلة للّعب على الإنترنت مع حضور احترافي في محفظتك.",
  },
];

const MODULES_M2 = [
  {
    id: "g11m2s1",
    badge: "Section 01 · OOP, AI & Animations",
    badgeAr: "القسم 01 · OOP، الذكاء الاصطناعي والأنيميشن",
    title: "OOP, AI & Animations",
    titleAr: "OOP، الذكاء الاصطناعي والأنيميشن",
    body: "Master the fundamentals of Object-Oriented Programming. Program smart NPC enemies using Unity's NavMesh and build dynamic animation state machines.",
    bodyAr: "أتقن أساسيات البرمجة الكائنية. برمج أعداء أذكياء باستخدام {{NavMesh}} من {{Unity}} وابنِ آلات حالة أنيميشن ديناميكية.",
    skill: "OOP & Game AI",
    lessons: [],
  },
  {
    id: "g11m2s2",
    badge: "Section 02 · Mechanics, Combat & Environments",
    badgeAr: "القسم 02 · الميكانيكا، القتال والبيئات",
    title: "Mechanics, Combat & Environments",
    titleAr: "الميكانيكا، القتال والبيئات",
    body: "Build the core gameplay loop! Code enemy spawners, instantiate projectiles for shooting mechanics, and design immersive worlds using Skyboxes.",
    bodyAr: "ابنِ حلقة اللعب الأساسية! برمج مولدات الأعداء، وأنشئ مقذوفات لميكانيكا إطلاق النار، وصمم عوالم غامرة باستخدام {{Skyboxes}}.",
    skill: "Combat Mechanics",
    lessons: [],
  },
  {
    id: "g11m2s3",
    badge: "Section 03 · Polish, Particles & Publishing",
    badgeAr: "القسم 03 · التلميع، الجسيمات والنشر",
    title: "Polish, Particles & Publishing",
    titleAr: "التلميع، الجسيمات والنشر",
    body: "Bring the game to life with Particle Effects and Cinemachine cameras. Export the project to WebGL and build a professional portfolio.",
    bodyAr: "أحيِ اللعبة بمؤثرات الجسيمات وكاميرات {{Cinemachine}}. صدّر المشروع إلى {{WebGL}} وابنِ بورتفوليو احترافي.",
    skill: "Polish & Publish",
    lessons: [],
  },
];

function Grade11Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade11PageInner />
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
  { num: 1, short: "M1", full: "Module 1 : Reality Studio", fullAr: "الوحدة 1 : ريالتي ستوديو" },
  { num: 2, short: "M2", full: "Module 2 : The Last Stand", fullAr: "الوحدة 2 : المواجهة الأخيرة" },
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

function Grade11PageInner() {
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

    // Strategy: a section is "active" once its top has crossed the viewport
    // midpoint and its bottom hasn't yet. We achieve that with a 1px-tall
    // observation band at 50% of the viewport (rootMargin -50% top / -50% bottom).
    // Any section intersecting that band is the one currently centered.
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrollingRef.current) return; // ignore during programmatic scroll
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

  // Scroll to hash target on initial load / hash change (e.g. /grade-11#module-2)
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
    // Defer so layout is ready
    const t = window.setTimeout(scrollToHash, 50);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  const scrollToModule = (n: 1 | 2) => {
    setActiveModule(n);
    // Lock observer updates briefly so the smooth-scroll doesn't flicker the
    // pill state as intermediate sections cross the midpoint band.
    isClickScrollingRef.current = true;
    if (clickScrollTimeoutRef.current) window.clearTimeout(clickScrollTimeoutRef.current);
    clickScrollTimeoutRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 900);
    const el = document.getElementById(`module-${n}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDownloadPdf = async (moduleNum: 1 | 2) => {
    if (exporting) return;
    const moduleEl = document.getElementById(`module-${moduleNum}`);
    if (!moduleEl) return;
    setExporting(true);
    setProgress({ current: 0, total: 1 });

    // Inject a clone of the "Grade 11 | <name>" title into the FIRST section
    // (the hero) so the PDF opens with the grade name attached to the hero
    // rather than as a lonely page of its own.
    const titleSource = document.querySelector<HTMLElement>(
      '[aria-label^="Grade 11"], [aria-label^="الصفّ 11"]',
    );
    const firstSection = moduleEl.querySelector<HTMLElement>("[data-pdf-section]");
    let injectedTitle: HTMLElement | null = null;
    if (titleSource && firstSection) {
      injectedTitle = titleSource.cloneNode(true) as HTMLElement;
      injectedTitle.removeAttribute("data-pdf-hide");
      injectedTitle.style.padding = "0 0 16px";
      firstSection.insertBefore(injectedTitle, firstSection.firstChild);
    }

    try {
      const filename =
        moduleNum === 2
          ? "grade-11-module-2-the-last-stand-curriculum.pdf"
          : "grade-11-module-1-reality-studio-curriculum.pdf";
      await exportElementToPdf(
        moduleEl,
        filename,
        (current, total) => setProgress({ current, total }),
      );
    } catch (err) {
      console.error("PDF export failed", err);
    } finally {
      if (injectedTitle && injectedTitle.parentNode) {
        injectedTitle.parentNode.removeChild(injectedTitle);
      }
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
        <GradePageTitle grade={11} />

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
                <ModuleTag number={moduleNum as 1 | 2} name={isM2 ? "The Last Stand" : "Reality Studio"} nameAr={isM2 ? "المواجهة الأخيرة" : "ريالتي ستوديو"} lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id={isM2 ? "g11m2-hero-title-1" : "g11-hero-title-1"} as="span" defaultValue={isM2 ? "Build 3D Games" : "Develop an AR Game"} valueAr={isM2 ? "ابنِ ألعاباً ثلاثية الأبعاد" : "طوّر لعبة واقع معزّز"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id={isM2 ? "g11m2-hero-title-2" : "g11-hero-title-2"} as="span" defaultValue={isM2 ? "Using Unity" : "with Unity"} valueAr={isM2 ? "باستخدام {{Unity}}" : "باستخدام {{Unity}}"} className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id={isM2 ? "g11m2-hero-body" : "g11-hero-body"}
                as="p"
                defaultValue={isM2 ? "Advance into professional 3D game engineering. Students master Object-Oriented Programming (OOP) in C#, engineer Artificial Intelligence for NPCs, and design complex animation systems to build and publish a fully playable 3D survival game." : "Step into the future of spatial computing. Students master the industry-standard Unity Engine and write pure C# code to build 3D worlds, control game physics, and develop interactive Augmented Reality mobile games."}
                valueAr={isM2 ? "انطلق إلى هندسة الألعاب ثلاثية الأبعاد الاحترافية. يتقن الطلاب البرمجة الكائنية بـ {{C#}}، ويصمّمون ذكاءً اصطناعياً للشخصيات، ويبنون أنظمة أنيميشن معقّدة لينتجوا وينشروا لعبة بقاء ثلاثية الأبعاد قابلة للّعب بالكامل." : "اخطُ نحو مستقبل الحوسبة المكانية. يتقن الطلاب محرّك {{Unity}} المعياري في الصناعة ويكتبون كود {{C#}} خالصاً لبناء عوالم ثلاثية الأبعاد، والتحكّم بفيزياء الألعاب، وتطوير ألعاب واقع معزّز تفاعلية على الموبايل."}
                className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
              />
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(moduleNum as 1 | 2)}
                  disabled={exporting}
                  data-pdf-hide
                  className="inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 sm:py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-bounce shadow-pop max-w-full disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <EditableText
                    id="g11-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id={isM2 ? "g11m2-hero-stat-1" : "g11-hero-stat-1"} as="span" defaultValue={isM2 ? "3 sections · 12 lessons" : "3 modules · 12 lessons"} valueAr={isM2 ? "3 أقسام · 12 درساً" : "3 وحدات · 12 درساً"} />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id={isM2 ? "g11m2-hero-stat-2" : "g11-hero-stat-2"} as="span" defaultValue={isM2 ? "Advanced 3D & AI" : "Unity & C# Development"} valueAr={isM2 ? "ثلاثي الأبعاد المتقدّم والذكاء الاصطناعي" : "تطوير بـ {{Unity}} و{{C#}}"} />
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className={isM2 ? "relative inline-block w-full max-w-sm sm:max-w-md mx-auto" : "relative w-full max-w-[180px] sm:max-w-[210px] mx-auto aspect-[340/735]"}>
                {isM2 ? (
                  <EditableImage
                    id="g11m2-hero-image"
                    defaultSrc={g11M2HeroImg}
                    alt="Zombie Rush 3D Survival Game hero"
                    width={1280}
                    height={720}
                    className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                  />
                ) : (
                  <EditableImage
                    id="g11-hero-image"
                    defaultSrc={heroImg}
                    alt="Grade 11 3D Game Creators hero"
                    width={340}
                    height={735}
                    className="w-full h-full object-contain rounded-2xl drop-shadow-2xl"
                  />
                )}
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id={isM2 ? "g11m2-hero-badge-eyebrow" : "g11-hero-badge-eyebrow"}
                    as="div"
                    defaultValue="Final Project"
                    valueAr={isM2 ? "المشروع النهائي" : "المشروع النهائي"}
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id={isM2 ? "g11m2-hero-badge-title" : "g11-hero-badge-title"}
                    as="div"
                    defaultValue={isM2 ? "Zombie Rush - 3D Survival Game" : "AR Maze Runner Mobile Game"}
                    valueAr={isM2 ? "{{Zombie Rush}} — لعبة بقاء ثلاثية الأبعاد" : "لعبة {{AR Maze Runner}} للموبايل"}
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
                <EditableText id="g11-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g11-outcomes-title-2" as="span" defaultValue="One confident game developer." valueAr="مطوّر ألعاب واثق واحد." className="block" />
              </h2>
              <EditableText
                id="g11-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills that bridge 3D design, professional code, and Augmented Reality deployment."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر بين التصميم ثلاثي الأبعاد والكود الاحترافي ونشر الواقع المعزّز."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {(isM2 ? [
                {
                  icon: iconBrick,
                  id: "g11m2-outcome-1",
                  title: "Implement OOP",
                  titleAr: "طبّق البرمجة الكائنية",
                  body: "Write scalable C# scripts using Classes, Objects, and Inheritance frameworks.",
                  bodyAr: "اكتب سكربتات {{C#}} قابلة للتوسّع باستخدام الفئات والكائنات وأُطر الوراثة.",
                },
                {
                  icon: iconCodeXml,
                  id: "g11m2-outcome-2",
                  title: "Engineer Game AI",
                  titleAr: "صمّم ذكاء الألعاب",
                  body: "Utilize Unity's Navigation Mesh to program smart NPCs that can track and chase the player.",
                  bodyAr: "استخدم شبكة ملاحة {{Unity}} لبرمجة شخصيات ذكية تتعقّب اللاعب وتطارده.",
                },
                {
                  icon: iconController,
                  id: "g11m2-outcome-3",
                  title: "Master Animation Logic",
                  titleAr: "أتقن منطق الأنيميشن",
                  body: "Build complex Animator state machines and trigger conditions using Vector3 distance logic.",
                  bodyAr: "ابنِ آلات حالة {{Animator}} معقّدة وشروط تشغيل باستخدام منطق مسافة {{Vector3}}.",
                },
                {
                  icon: iconDatabase,
                  id: "g11m2-outcome-4",
                  title: "Publish a Web Portfolio",
                  titleAr: "انشر محفظة ويب",
                  body: "Export the final game to WebGL, publish it on Itch.io, and design a professional portfolio website.",
                  bodyAr: "صدّر اللعبة النهائية إلى {{WebGL}}، وانشرها على {{Itch.io}}، وصمّم موقع محفظة احترافي.",
                },
              ] : [
                {
                  icon: iconCodeXml,
                  id: "g11-outcome-1",
                  title: "Master 3D Game Architecture",
                  titleAr: "أتقن هندسة الألعاب ثلاثية الأبعاد",
                  body: "Navigate the Unity editor, design 3D levels, and manage game assets using Prefabs and textures.",
                  bodyAr: "تنقّل في محرّر {{Unity}}، وصمّم مستويات ثلاثية الأبعاد، وأدر أصول اللعبة باستخدام {{Prefabs}} و{{textures}}.",
                },
                {
                  icon: iconBrick,
                  id: "g11-outcome-2",
                  title: "Code with C#",
                  titleAr: "برمج بـ {{C#}}",
                  body: "Write professional scripts to handle variables, functions, and the core Start/Update game loops.",
                  bodyAr: "اكتب سكربتات احترافية للتعامل مع المتغيّرات والدوال وحلقات اللعبة الأساسية {{Start/Update}}.",
                },
                {
                  icon: iconDatabase,
                  id: "g11-outcome-3",
                  title: "Program Physics Mechanics",
                  titleAr: "برمج الميكانيكا الفيزيائية",
                  body: "Apply rigidbodies, physics forces, and logic for complex collision and trigger events.",
                  bodyAr: "طبّق {{rigidbodies}} وقوى الفيزياء والمنطق لأحداث التصادم والتشغيل المعقّدة.",
                },
                {
                  icon: iconController,
                  id: "g11-outcome-4",
                  title: "Build for Augmented Reality",
                  titleAr: "ابنِ للواقع المعزّز",
                  body: "Utilize Vuforia's AR Camera and Image Targets to project digital environments into the real world.",
                  bodyAr: "استخدم كاميرا {{Vuforia AR}} و{{Image Targets}} لإسقاط البيئات الرقمية في العالم الحقيقي.",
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
                  id="g11-tools-title"
                  as="span"
                  defaultValue="Game Developer's Tech Stack"
                  valueAr="منظومة أدوات مطوّر الألعاب"
                  className="block"
                />
              </h2>
              <EditableText
                id="g11-tools-body"
                as="p"
                defaultValue="Learn 3D game development through hands-on work with industry-standard tools and frameworks."
                valueAr="تعلّم تطوير الألعاب ثلاثية الأبعاد عبر العمل التطبيقي بأدوات وأطر معيارية في الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 ${isM2 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-6 sm:gap-8 max-w-7xl mx-auto justify-items-center`}>
              {(isM2 ? [
                {
                  id: "m2-navmesh",
                  image: logoVscodeGithub,
                  alt: "Unity NavMesh & AI",
                  tint: "bg-primary-soft",
                  title: "Unity NavMesh & AI",
                  titleAr: "{{Unity NavMesh}} والذكاء الاصطناعي",
                  body: "Advanced Unity components used to bake navigation meshes and program intelligent NPC pathfinding and behavior.",
                  bodyAr: "مكوّنات {{Unity}} متقدّمة تُستخدم لإنشاء شبكات ملاحة وبرمجة تخطيط مسارات وسلوك ذكيّ للشخصيات.",
                },
                {
                  id: "m2-oop",
                  image: htmlCssImg,
                  alt: "C# Object-Oriented Programming",
                  tint: "bg-[#F0F4FF]",
                  title: "C# Object-Oriented Programming",
                  titleAr: "البرمجة الكائنية بـ {{C#}}",
                  body: "Writing scalable, professional code using Classes, Inheritance, and complex data structures like Arrays.",
                  bodyAr: "كتابة كود احترافي قابل للتوسّع باستخدام الفئات والوراثة وهياكل بيانات معقّدة كالمصفوفات.",
                },
                {
                  id: "m2-cinemachine",
                  image: g11M2WebglImg,
                  alt: "WebGL logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Cinemachine & WebGL",
                  titleAr: "{{Cinemachine}} و{{WebGL}}",
                  body: "Professional tools to create cinematic camera movements and export the final 3D game directly to web browsers via Itch.io.",
                  bodyAr: "أدوات احترافية لإنشاء حركات كاميرا سينمائية وتصدير اللعبة ثلاثية الأبعاد النهائية مباشرة إلى المتصفّحات عبر {{Itch.io}}.",
                },
              ] : [
                {
                  id: "unity",
                  image: logoVscodeGithub,
                  alt: "Unity Engine logo",
                  tint: "bg-primary-soft",
                  title: "Unity Engine",
                  titleAr: "محرّك {{Unity}}",
                  body: "The world's leading real-time 3D development platform used by professionals to create top-tier video games and AR/VR experiences.",
                  bodyAr: "منصّة التطوير ثلاثي الأبعاد في الزمن الحقيقي الرائدة عالمياً، يستخدمها المحترفون لصنع ألعاب فيديو من الطراز الأوّل وتجارب {{AR/VR}}.",
                },
                {
                  id: "csharp",
                  image: htmlCssImg,
                  alt: "C# Programming illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "C# Programming",
                  titleAr: "برمجة {{C#}}",
                  body: "A powerful, industry-standard programming language used to script complex game logic, physics interactions, and player mechanics.",
                  bodyAr: "لغة برمجة قوية ومعيارية في الصناعة تُستخدم لبرمجة منطق الألعاب المعقّد، والتفاعلات الفيزيائية، وميكانيكا اللاعب.",
                },
                {
                  id: "vuforia",
                  image: logoBootstrap,
                  alt: "Vuforia AR logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Vuforia AR",
                  titleAr: "{{Vuforia AR}}",
                  body: "An advanced Augmented Reality software development kit that allows students to project their 3D games into the real physical world via mobile cameras.",
                  bodyAr: "حزمة تطوير برمجيات واقع معزّز متقدّمة تتيح للطلاب إسقاط ألعابهم ثلاثية الأبعاد على العالم الحقيقي عبر كاميرات الموبايل.",
                },
                {
                  id: "linkedin",
                  image: logoLinkedin,
                  alt: "LinkedIn game developer portfolio",
                  tint: "bg-[#E8F1FB]",
                  title: "LinkedIn Game Dev Portfolio",
                  titleAr: "ملف {{LinkedIn}} لمطوّر الألعاب",
                  body: "Students publish their 3D games and AR experiences on a professional LinkedIn profile, share gameplay reels, and connect with the global game development community to showcase their work.",
                  bodyAr: "ينشر الطلاب ألعابهم ثلاثية الأبعاد وتجارب الواقع المعزّز على ملف {{LinkedIn}} مهني، ويشاركون لقطات اللعب، ويتواصلون مع مجتمع تطوير الألعاب العالمي لعرض أعمالهم.",
                },
              ]).map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <EditableImage
                      id={`g11-tool-${t.id}-img`}
                      defaultSrc={t.image}
                      alt={t.alt}
                      loading="lazy"
                      width={768}
                      height={512}
                      className={t.id === "linkedin" || t.id === "m2-linkedin" ? "max-h-[55%] max-w-[50%] object-scale-down" : "max-h-[72%] max-w-[63%] object-scale-down"}
                    />
                  </div>
                  <div className="px-2 pb-2 text-center">
                    <EditableText
                      id={`g11-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g11-tool-${t.id}-body`}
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
                <EditableText id={isM2 ? "g11m2-path-title-1" : "g11-path-title-1"} as="span" defaultValue={isM2 ? "Three sections." : "Three modules."} valueAr={isM2 ? "ثلاثة أقسام." : "ثلاث وحدات."} className="block" />
                <EditableText id={isM2 ? "g11m2-path-title-2" : "g11-path-title-2"} as="span" defaultValue={isM2 ? "A complete 3D survival game at the end." : "A playable AR mobile game at the end."} valueAr={isM2 ? "لعبة بقاء ثلاثية الأبعاد متكاملة في النهاية." : "لعبة واقع معزّز قابلة للّعب على الموبايل في النهاية."} className="block" />
              </h2>
              <EditableText
                id={isM2 ? "g11m2-path-body" : "g11-path-body"}
                as="p"
                defaultValue={isM2 ? "From OOP in C# and NavMesh AI to cinematic polish and a WebGL launch — engineer and ship a 3D zombie survival game." : "From your first 3D level in Unity to a Vuforia-powered AR experience deployed on a real mobile device."}
                valueAr={isM2 ? "من البرمجة الكائنية بـ {{C#}} وذكاء {{NavMesh}} إلى اللمسات السينمائية وإطلاق {{WebGL}} — اصنع وانشر لعبة بقاء زومبي ثلاثية الأبعاد." : "من أوّل مستوى ثلاثي الأبعاد لك في {{Unity}} إلى تجربة واقع معزّز مدعومة بـ {{Vuforia}} منشورة على جهاز موبايل حقيقي."}
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={isM2 ? MODULES_M2 : MODULES} images={isM2 ? [g11M2Section01, g11M2Section02, g11M2Section03] : [g9Module01, g9Module02, g9Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g11-skills-title"
                as="h2"
                defaultValue="More than just code."
                valueAr="أكثر من مجرّد كود."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id={isM2 ? "g11m2-skills-body" : "g11-skills-body"}
                as="p"
                defaultValue={isM2 ? "Every student leaves this module with advanced 3D engineering skills — OOP in C#, NPC AI, combat systems, cinematic polish, and a WebGL build ready to publish." : "Every Grade 11 graduate leaves with applied 3D game development skills, AR deployment know-how, and the soft skills to pitch their work with confidence."}
                valueAr={isM2 ? "يغادر كلّ طالب هذه الوحدة بمهارات هندسية متقدّمة ثلاثية الأبعاد — البرمجة الكائنية بـ {{C#}}، وذكاء الشخصيات، وأنظمة القتال، واللمسات السينمائية، ونسخة {{WebGL}} جاهزة للنشر." : "كلّ خرّيج صفّ حادي عشر يغادر بمهارات تطبيقية في تطوير الألعاب ثلاثية الأبعاد، ومعرفة بنشر الواقع المعزّز، ومهارات شخصية لعرض عمله بثقة."}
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
                      id={`${isM2 ? "g11m2" : "g11"}-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={(s as { titleAr?: string }).titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g11m2" : "g11"}-skill-${s.id}-body`}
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
                      id={`${isM2 ? "g11m2" : "g11"}-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={(s as { titleAr?: string }).titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g11m2" : "g11"}-softskill-${s.id}-body`}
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
                <EditableText id={isM2 ? "g11m2-capstone-title-1" : "g11-capstone-title-1"} as="span" defaultValue={isM2 ? "The Module Project" : "The Graduation Project"} valueAr={isM2 ? "مشروع الوحدة" : "مشروع التخرّج"} className="block" />
                <EditableText id={isM2 ? "g11m2-capstone-title-2" : "g11-capstone-title-2"} as="span" defaultValue={isM2 ? "Zombie Rush — 3D Survival Game." : "AR Maze Runner Mobile Game."} valueAr={isM2 ? "{{Zombie Rush}} — لعبة بقاء ثلاثية الأبعاد." : "لعبة {{AR Maze Runner}} للموبايل."} className="block text-primary" />
              </h2>
              <EditableText
                id={isM2 ? "g11m2-capstone-body" : "g11-capstone-body"}
                as="p"
                defaultValue={isM2 ? "By the end of this module, every student engineers a full 3D wave-survival shooter with NavMesh-driven zombie AI, combat mechanics, particle effects, and publishes it to the web via WebGL." : "By the end of this course, every student builds and proudly deploys an Augmented Reality mobile game powered by Unity, C#, and Vuforia."}
                valueAr={isM2 ? "بنهاية هذه الوحدة، يصنع كلّ طالب لعبة إطلاق نار للبقاء ثلاثية الأبعاد كاملة مع ذكاء زومبي مبني على {{NavMesh}}، وميكانيكيات قتال، ومؤثّرات جسيمات، وينشرها على الويب عبر {{WebGL}}." : "بنهاية الكورس، يبني كلّ طالب وينشر بفخر لعبة واقع معزّز للموبايل مدعومة بـ {{Unity}} و{{C#}} و{{Vuforia}}."}
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = isM2 ? [
                {
                  id: "m2-p1",
                  title: "Zombie Rush - 3D Survival Game",
                  titleAr: "{{Zombie Rush}} — لعبة بقاء ثلاثية الأبعاد",
                  intro: "Students engineer a complete 3D wave-survival shooter. Featuring intelligent zombie NPCs driven by NavMesh AI, complex shooting mechanics, particle effects, and dynamic health UI.",
                  introAr: "يصمّم الطلاب لعبة إطلاق نار للبقاء بموجات كاملة ثلاثية الأبعاد، مع شخصيات زومبي ذكية مدعومة بذكاء {{NavMesh}}، وميكانيكيات إطلاق نار معقّدة، ومؤثّرات جسيمات، وواجهة صحّة ديناميكية.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: g11M2ZombieRushImg,
                  exportImage: g11M2HeroImg as string | undefined,
                  alt: "Zombie Rush 3D survival game preview",
                },
                {
                  id: "m2-p2",
                  title: "WebGL Launch & Portfolio",
                  titleAr: "إطلاق {{WebGL}} والمحفظة",
                  intro: "Students export their polished game for web browsers, publish it to Itch.io, and design a professional portfolio website to showcase their work.",
                  introAr: "يصدّر الطلاب لعبتهم المصقولة إلى متصفّحات الويب، وينشرونها على {{Itch.io}}، ويصمّمون موقع محفظة احترافي لعرض أعمالهم.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: g11M2WebglLaunchImg,
                  exportImage: undefined as string | undefined,
                  alt: "WebGL launch and portfolio showcase",
                },
              ] : [
                {
                  id: "p1",
                  title: "AR Maze Runner Mobile Game",
                  titleAr: "لعبة {{AR Maze Runner}} للموبايل",
                  intro: "Bring the game to your living room! Students program a 3D maze that projects onto a real physical surface via their phone cameras. Players navigate the maze, collect coins, and avoid bombs.",
                  introAr: "أحضر اللعبة إلى غرفة معيشتك! يبرمج الطلاب متاهة ثلاثية الأبعاد تُسقَط على سطح فيزيائي حقيقي عبر كاميرا الهاتف. يتنقّل اللاعبون في المتاهة، ويجمعون العملات، ويتجنّبون القنابل.",
                  bullets: [
                    "3D Maze Design: Build a multi-level 3D maze in Unity using Prefabs and textures.",
                    "AR Projection: Use Vuforia Image Targets to project the maze onto any real-world surface.",
                    "Game Mechanics: Code coin collection, bomb hazards, and player movement with C# physics.",
                  ],
                  bulletsAr: [
                    "تصميم متاهة ثلاثية الأبعاد: ابنِ متاهة متعدّدة المستويات في {{Unity}} باستخدام {{Prefabs}} و{{textures}}.",
                    "إسقاط الواقع المعزّز: استخدم {{Vuforia Image Targets}} لإسقاط المتاهة على أيّ سطح في العالم الحقيقي.",
                    "ميكانيكا اللعبة: برمج جمع العملات ومخاطر القنابل وحركة اللاعب باستخدام فيزياء {{C#}}.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg as string | undefined,
                  alt: "AR Maze Runner mobile game preview",
                },
                {
                  id: "p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students compile their project, test their mobile Android builds, present their AR achievements using Canva, and publish their work on LinkedIn to build a professional game developer profile.",
                  introAr: "اخطُ نحو الأضواء. يجمّع الطلاب مشاريعهم، ويختبرون إصدارات {{Android}} المحمولة، ويعرضون إنجازاتهم في الواقع المعزّز باستخدام {{Canva}}، وينشرون أعمالهم على {{LinkedIn}} لبناء ملف مهني كمطوّري ألعاب.",
                  bullets: [
                    "Android Build: Compile and test your AR game on a real mobile Android device.",
                    "Canva Presentation: Design a professional pitch deck to showcase your project's journey.",
                    "Live Demo: Present your AR achievements and demo the maze runner to a real audience.",
                    "LinkedIn Profile: Create a professional LinkedIn profile, publish your 3D games and AR projects, and connect with the global game development community.",
                  ],
                  bulletsAr: [
                    "إصدار {{Android}}: جمّع لعبة الواقع المعزّز واختبرها على جهاز {{Android}} حقيقي.",
                    "عرض {{Canva}}: صمّم عرضاً تقديمياً احترافياً لإبراز رحلة مشروعك.",
                    "عرض مباشر: اعرض إنجازاتك في الواقع المعزّز وقدّم لعبة المتاهة أمام جمهور حقيقي.",
                    "ملف {{LinkedIn}}: أنشئ ملفاً مهنياً على {{LinkedIn}}، وانشر ألعابك ثلاثية الأبعاد ومشاريع الواقع المعزّز، وتواصل مع مجتمع تطوير الألعاب العالمي.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "LinkedIn game developer portfolio showcasing AR and 3D game projects",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g11-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g11-capstone-${p.id}-intro`}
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
                                id={`g11-capstone-${p.id}-b${i}`}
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
                          maxWidth: "calc(100% - 64px)",
                          maxHeight: "calc(100% - 64px)",
                        }}
                        className="w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27]"
                      >
                        <EditableImage
                          id={`g11-capstone-${p.id}-image`}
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
