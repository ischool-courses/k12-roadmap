import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g3Module01Asset from "@/assets/g3-module-01.png";
import g3Module02Asset from "@/assets/g3-module-02.png";
import g3Module03Asset from "@/assets/g3-module-03.png";
const g3Module01 = g3Module01Asset;
const g3Module02 = g3Module02Asset;
const g3Module03 = g3Module03Asset;
import { Download } from "lucide-react";
import heroAsset from "@/assets/g3-playquest-arcade.webp";
const heroImg = heroAsset;
import g3M2HeroAsset from "@/assets/g3-m2-hero.webp";
import tynkerLogoAsset from "@/assets/tynker-logo.png";
const g3M2HeroImg = g3M2HeroAsset;
const tynkerLogo = tynkerLogoAsset;

import fitmeAppAsset from "@/assets/g3-capstone.gif.asset.json";
const fitmeAppImg = fitmeAppAsset.url;
import fitmeAppStaticImg from "@/assets/g2-capstone-1-static.webp";
import pitchStageAsset from "@/assets/g3-pitch.png";
const pitchStageImg = pitchStageAsset;
import g3M2PitchImg from "@/assets/g3-m2-pitch.jpg";
import g3M2CapstoneAsset from "@/assets/g3-m2-capstone.webp";
const g3M2CapstoneImg = g3M2CapstoneAsset;

import logoPython from "@/assets/g2-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
import logoCodeOrg from "@/assets/g1-tool-1.png";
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
import iconG8Ai from "@/assets/icons/g8-ai.svg";
import iconFlowchart from "@/assets/icons/flowchart.svg";


import { EditableProvider } from "@/components/editable/EditableContext";
import { EditableText } from "@/components/editable/EditableText";
import { EditableImage } from "@/components/editable/EditableImage";
import { LanguageProvider, useLang } from "@/components/i18n/LanguageContext";

export const Route = createFileRoute("/grade-3")({
  head: () => ({
    meta: [
      { title: "Grade 3 — Arcade Builders · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 3 Arcade Builders journey: design mobile apps and arcade games with Code.org App Lab and build web games with Tynker.",
      },
      { property: "og:title", content: "Grade 3 — Arcade Builders" },
      {
        property: "og:description",
        content:
          "Turn screen time into app creation with interactive mobile games and web-based platformers.",
      },
    ],
  }),
  component: Grade3Page,
});

// ── Module 1 (Tiny Arcade) skill lists ──────────────────────────────
const TECH_SKILLS = [
  {
    id: "applab",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "App Lab Coding",
    titleAr: "البرمجة في {{App Lab}}",
    body: "Use Code.org App Lab to design, code, and run multi-screen mobile apps with block-based programming.",
    bodyAr: "استخدم {{Code.org App Lab}} لتصميم وبرمجة وتشغيل تطبيقات محمولة متعدّدة الشاشات بالبرمجة بالكتل.",
  },
  {
    id: "events",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Event-Driven Programming",
    titleAr: "البرمجة الموجّهة بالأحداث",
    body: "Trigger actions, animations, and screen changes with events and listeners on every tap.",
    bodyAr: "شغّل الإجراءات والرسوم المتحرّكة وتغييرات الشاشة بالأحداث والمستمعين عند كلّ نقرة.",
  },
  {
    id: "uiux",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "UI/UX Wireframing",
    titleAr: "تصميم واجهات {{UI/UX}}",
    body: "Wireframe screens and apply design thinking to make apps clear, friendly, and easy to use.",
    bodyAr: "ارسم مخطّطات الشاشات وطبّق التفكير التصميمي لجعل التطبيقات واضحة وسهلة الاستخدام.",
  },
  {
    id: "mechanics",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Game Mechanics",
    titleAr: "ميكانيكا الألعاب",
    body: "Combine variables, lists, loops, and conditionals to build smart game rules and scoring.",
    bodyAr: "ادمج المتغيّرات والقوائم والحلقات والشروط لبناء قواعد ألعاب ذكية ونظام نقاط.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "creative",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Creative Problem Solving",
    titleAr: "حلّ المشكلات الإبداعي",
    body: "Imagine original app ideas and find inventive ways to bring them to life with code.",
    bodyAr: "تخيّل أفكار تطبيقات أصيلة وابتكر طرقاً لتحقيقها بالشيفرة.",
  },
  {
    id: "empathy",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "User Empathy",
    titleAr: "التعاطف مع المستخدم",
    body: "Step into the user's shoes to design experiences that feel intuitive and fun.",
    bodyAr: "ضع نفسك مكان المستخدم لتصميم تجارب بديهية وممتعة.",
  },
  {
    id: "task",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Task Management",
    titleAr: "إدارة المهامّ",
    body: "Break a big app idea into small, focused steps and ship them one at a time.",
    bodyAr: "قسّم فكرة التطبيق الكبيرة إلى خطوات صغيرة مركّزة وأنجزها واحدة تلو الأخرى.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Presentation",
    titleAr: "العرض الرقمي",
    body: "Design slides and confidently present your arcade app to parents and peers.",
    bodyAr: "صمّم الشرائح وقدّم تطبيق الأركيد الخاصّ بك بثقة أمام الأهل والزملاء.",
  },
];

const MODULES = [
  {
    id: "g3m1",
    badge: "Module 01 · App Design & Event Logic",
    badgeAr: "الوحدة 01 · تصميم التطبيقات ومنطق الأحداث",
    title: "App Design & Event Logic",
    titleAr: "تصميم التطبيقات ومنطق الأحداث",
    body: "Learn what makes a great app! Explore UI/UX wireframing, the RGB color system, and learn how to use Event Listeners to make digital buttons interactive.",
    bodyAr: "تعلّم ما الذي يصنع تطبيقاً رائعاً! استكشف تصميم {{UI/UX}}، ونظام الألوان {{RGB}}، وتعلّم استخدام مستمعي الأحداث لجعل الأزرار تفاعلية.",
    skill: "Interface Design",
    lessons: [],
  },
  {
    id: "g3m1-s2",
    badge: "Module 02 · Smart Code & Debugging Detectives",
    badgeAr: "الوحدة 02 · الشيفرة الذكية ومحقّقو الأخطاء",
    title: "Smart Code & Debugging Detectives",
    titleAr: "الشيفرة الذكية ومحقّقو الأخطاء",
    body: "Make your code smart! Use lists to manage data, if-else statements to make decisions, loops to automate actions, and learn to squash code bugs.",
    bodyAr: "اجعل شيفرتك ذكية! استخدم القوائم لإدارة البيانات وعبارات الشرط لاتّخاذ القرارات والحلقات لأتمتة الإجراءات، وتعلّم إصلاح الأخطاء.",
    skill: "Logic & Debugging",
    lessons: [],
  },
  {
    id: "g3m1-s3",
    badge: "Module 03 · Math, History & The Arcade Build",
    badgeAr: "الوحدة 03 · الرياضيات والتاريخ وبناء الأركيد",
    title: "Math, History & The Arcade Build",
    titleAr: "الرياضيات والتاريخ وبناء الأركيد",
    body: "Discover the history of arcade pixels. Use arithmetic operators to calculate game scores and begin constructing your final multi-screen mobile application.",
    bodyAr: "اكتشف تاريخ بكسلات الأركيد. استخدم المعاملات الحسابية لحساب نقاط الألعاب وابدأ ببناء تطبيقك المحمول النهائي متعدّد الشاشات.",
    skill: "Project Ownership",
    lessons: [],
  },
];

// ── Module 2 (Beyond Gamers — Tynker) ───────────────────────────────
const TECH_SKILLS_M2 = [
  {
    id: "tynker-prog",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Tynker Programming",
    titleAr: "البرمجة على {{Tynker}}",
    body: "Master the Tynker visual programming platform to build interactive web-based games end to end.",
    bodyAr: "أتقن منصّة {{Tynker}} للبرمجة البصرية لبناء ألعاب ويب تفاعلية من البداية حتى النهاية.",
  },
  {
    id: "physics",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Physics (Gravity & Velocity)",
    titleAr: "الفيزياء (الجاذبية والسرعة)",
    body: "Control gravity, velocity, and static actors to build realistic physics-based gameplay.",
    bodyAr: "تحكّم في الجاذبية والسرعة والعناصر الثابتة لبناء لعبة واقعية قائمة على الفيزياء.",
  },
  {
    id: "cloning",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Cloning & Collisions",
    titleAr: "الاستنساخ والتصادمات",
    body: "Use cloning and collision detection to create dynamic, responsive gameplay environments.",
    bodyAr: "استخدم الاستنساخ واكتشاف التصادم لإنشاء بيئات لعب ديناميكية ومتجاوبة.",
  },
  {
    id: "gdlc",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Game Development Life Cycle",
    titleAr: "دورة حياة تطوير الألعاب",
    body: "Design, build, test, and pitch a complete multi-level platformer following the full GDLC.",
    bodyAr: "صمّم وابنِ واختبر وقدّم لعبة منصّات كاملة متعدّدة المستويات وفق دورة {{GDLC}} كاملة.",
  },
];

const SOFT_SKILLS_M2 = [
  {
    id: "algo-logic",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Algorithmic Logic",
    titleAr: "المنطق الخوارزمي",
    body: "Break gameplay into ordered, testable steps that drive every actor and event.",
    bodyAr: "قسّم اللعب إلى خطوات مرتّبة وقابلة للاختبار تحرّك كلّ عنصر وحدث.",
  },
  {
    id: "story",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Game Storytelling",
    titleAr: "السرد في الألعاب",
    body: "Craft multi-level game stories with characters, goals, and engaging worlds.",
    bodyAr: "اصنع قصص ألعاب متعدّدة المستويات بشخصيّات وأهداف وعوالم جذّابة.",
  },
  {
    id: "pm",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Project Management",
    titleAr: "إدارة المشاريع",
    body: "Plan, prioritize, and ship a full game across the Game Development Life Cycle.",
    bodyAr: "خطّط ورتّب الأولويّات وأطلق لعبة كاملة عبر دورة حياة تطوير الألعاب.",
  },
  {
    id: "present",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "التقديم بثقة",
    body: "Use Canva to design slides and pitch your final platformer game to an audience.",
    bodyAr: "استخدم {{Canva}} لتصميم شرائح وتقديم لعبة المنصّات النهائية أمام الجمهور.",
  },
];

const MODULES_M2 = [
  {
    id: "g3m2-s1",
    badge: "Section 01 · Core Mechanics & Logic",
    badgeAr: "القسم 01 · الآليّات الأساسية والمنطق",
    title: "Core Mechanics & Logic",
    titleAr: "الآليّات الأساسية والمنطق",
    body: "Make actors move! Master loops, conditions, and events to program animations, create clones, and build scoring and health systems.",
    bodyAr: "حرّك العناصر! أتقن الحلقات والشروط والأحداث لبرمجة الرسوم المتحرّكة، وإنشاء النسخ، وبناء أنظمة النقاط والصحّة.",
    skill: "Mechanics & Logic",
    lessons: [],
  },
  {
    id: "g3m2-s2",
    badge: "Section 02 · Physics & Storytelling",
    badgeAr: "القسم 02 · الفيزياء والسرد",
    title: "Physics & Storytelling",
    titleAr: "الفيزياء والسرد",
    body: "Bring your world to life. Explore game physics like gravity and velocity, understand static actors, and craft multi-level game stories.",
    bodyAr: "أحيِ عالمك. استكشف فيزياء الألعاب كالجاذبية والسرعة، وافهم العناصر الثابتة، واصنع قصص ألعاب متعدّدة المستويات.",
    skill: "Physics & Story",
    lessons: [],
  },
  {
    id: "g3m2-s3",
    badge: "Section 03 · The Game Life Cycle & AI",
    badgeAr: "القسم 03 · دورة حياة اللعبة والذكاء الاصطناعي",
    title: "The Game Life Cycle & AI",
    titleAr: "دورة حياة اللعبة والذكاء الاصطناعي",
    body: "Become a game studio! Follow the full Game Development Life Cycle (GDLC), generate backgrounds using AI, and pitch your final game to parents.",
    bodyAr: "كُن استوديو ألعاب! اتّبع دورة حياة تطوير الألعاب ({{GDLC}}) الكاملة، وأنشئ الخلفيات باستخدام الذكاء الاصطناعي، وقدّم لعبتك النهائية للأهل.",
    skill: "GDLC & AI",
    lessons: [],
  },
];

// ── Module Nav Toggle ───────────────────────────────────────────────
type ModuleMeta = { num: 1 | 2; short: string; full: string; fullAr: string };
const MODULE_NAV_ITEMS: ModuleMeta[] = [
  { num: 1, short: "M1", full: "Module 1 : Tiny Arcade", fullAr: "الوحدة 1 : الأركيد الصغير" },
  { num: 2, short: "M2", full: "Module 2 : Beyond Gamers", fullAr: "الوحدة 2 : ما بعد اللاعبين" },
];

function ModuleStaticTag({ num }: { num: 1 | 2 }) {
  const { lang } = useLang();
  const meta = MODULE_NAV_ITEMS.find((m) => m.num === num)!;
  const label = lang === "ar" ? meta.fullAr : meta.full;
  return (
    <div className="rounded-full module-chip px-4 py-1 text-sm font-medium w-fit mb-4">
      {label}
    </div>
  );
}

function Grade3Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade3PageInner />
      </EditableProvider>
    </LanguageProvider>
  );
}

function Grade3PageInner() {
  const exportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const { lang } = useLang();
  const location = useLocation();
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const el = document.getElementById(hash);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const t = window.setTimeout(scrollToHash, 100);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [location.pathname]);


  const handleDownloadPdf = async () => {
    if (!exportRef.current || exporting) return;
    setExporting(true);
    setProgress({ current: 0, total: 1 });
    try {
      await exportElementToPdf(
        exportRef.current,
        "grade-3-arcade-builders-curriculum.pdf",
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
        <SiteHeader />
        <GradePageTitle grade={3} />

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
                      <ModuleStaticTag num={isM2 ? 2 : 1} />
                    </div>
                    <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                      {isM2 ? (
                        <>
                          <EditableText id="g3m2-hero-title-1" as="span" defaultValue="Build Web-Based Games" valueAr="ابنِ ألعاب ويب" className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                          <EditableText id="g3m2-hero-title-2" as="span" defaultValue="with Tynker." valueAr="مع {{Tynker}}." className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                        </>
                      ) : (
                        <>
                          <EditableText id="g3-hero-title-1" as="span" defaultValue={"Build Mobile Games"} valueAr={"ابنِ ألعاباً محمولة"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                          <EditableText id="g3-hero-title-2" as="span" defaultValue="with App Lab" valueAr="مع {{App Lab}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                        </>
                      )}
                    </h1>
                    <EditableText
                      id={isM2 ? "g3m2-hero-body" : "g3-hero-body"}
                      as="p"
                      defaultValue={isM2 ? "Transition into full web-based game development! Students master the Tynker platform to program movement, animation, and game physics. They will use advanced logic to build scoring systems and design complete multi-level games using the Game Development Life Cycle." : "Turn screen time into app creation! Students transition from coding puzzles to building interactive mobile interfaces. They will learn UI/UX design, master event-driven programming, and build multi-game arcade apps using block-based coding."}
                      valueAr={isM2 ? "انتقل إلى تطوير الألعاب على الويب بالكامل! يتقن الطلاب منصّة {{Tynker}} لبرمجة الحركة والرسوم المتحرّكة وفيزياء الألعاب. يستخدمون منطقاً متقدّماً لبناء أنظمة النقاط وتصميم ألعاب كاملة متعدّدة المستويات باستخدام دورة حياة تطوير الألعاب." : "حوّل وقت الشاشة إلى صناعة تطبيقات! ينتقل الطلاب من ألغاز البرمجة إلى بناء واجهات محمولة تفاعلية. سيتعلّمون تصميم {{UI/UX}}، ويتقنون البرمجة الموجّهة بالأحداث، ويبنون تطبيقات أركيد متعدّدة الألعاب بالبرمجة بالكتل."}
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
                          id="g3-cta-curriculum-big"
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
                          <EditableText id="g3m2-hero-stat" as="span" defaultValue="3 sections · 12 lessons · Web Game Development" valueAr="3 أقسام · 12 درساً · تطوير ألعاب الويب" />
                        ) : (
                          <>
                            <EditableText id="g3-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                            <span aria-hidden>&nbsp;·&nbsp;</span>
                            <EditableText id="g3-hero-stat-2" as="span" defaultValue="Interactive App Building" valueAr="بناء تطبيقات تفاعلية" />
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <div className={"relative inline-block w-full mx-auto " + (isM2 ? "max-w-[360px] sm:max-w-md lg:max-w-lg" : "max-w-[180px] sm:max-w-[200px] md:max-w-[220px]")}>
                      <EditableImage
                        id={isM2 ? "g3m2-hero-image" : "g3-hero-image"}
                        defaultSrc={isM2 ? g3M2HeroImg : heroImg}
                        alt={isM2 ? "Grade 3 Beyond Gamers hero" : "Grade 3 Arcade Builders hero"}
                        width={1280}
                        height={960}
                        className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                      />
                      <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                        <EditableText
                          id={isM2 ? "g3m2-hero-badge-eyebrow" : "g3-hero-badge-eyebrow"}
                          as="div"
                          defaultValue="Final Project"
                          valueAr="المشروع النهائي"
                          className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                        />
                        <EditableText
                          id={isM2 ? "g3m2-hero-badge-title" : "g3-hero-badge-title"}
                          as="div"
                          defaultValue={isM2 ? "Codey Adventures" : "Play Quest Arcade"}
                          valueAr={isM2 ? "مغامرات {{Codey}}" : "تطبيق {{Play Quest}} للأركيد"}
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
                      <EditableText id={isM2 ? "g3m2-outcomes-title-1" : "g3-outcomes-title-1"} as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                      <EditableText id={isM2 ? "g3m2-outcomes-title-2" : "g3-outcomes-title-2"} as="span" defaultValue="One confident coder." valueAr="مبرمج واحد واثق." className="block" />
                    </h2>
                    <EditableText
                      id="g3-outcomes-body"
                      as="p"
                      defaultValue="Real, transferable skills you'll use far beyond the classroom."
                      valueAr="مهارات حقيقية وقابلة للنقل ستستخدمها بعيداً عن قاعة الدراسة."
                      className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    />
                  </div>

                  <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                    {(isM2 ? [
                      {
                        icon: iconCodeXml,
                        id: "g3m2-outcome-1",
                        title: "Master Tynker Fundamentals",
                        titleAr: "أتقن أساسيّات {{Tynker}}",
                        body: "Navigate the interface and program actor movement, character costumes, and rigs.",
                        bodyAr: "تصفّح الواجهة وبرمج حركة العناصر وأزياء الشخصيّات والهياكل.",
                      },
                      {
                        icon: iconBrick,
                        id: "g3m2-outcome-2",
                        title: "Code Advanced Mechanics",
                        titleAr: "برمج آليّات متقدّمة",
                        body: "Use events, loops, and conditional logic to implement cloning, collision detection, and mouse controls.",
                        bodyAr: "استخدم الأحداث والحلقات والمنطق الشرطي لتطبيق الاستنساخ واكتشاف التصادم والتحكّم بالفأرة.",
                      },
                      {
                        icon: iconDatabase,
                        id: "g3m2-outcome-3",
                        title: "Implement Game Physics",
                        titleAr: "طبّق فيزياء الألعاب",
                        body: "Control gravity, velocity, and static actors to build realistic physics-based levels.",
                        bodyAr: "تحكّم في الجاذبية والسرعة والعناصر الثابتة لبناء مستويات واقعية قائمة على الفيزياء.",
                      },
                      {
                        icon: iconController,
                        id: "g3m2-outcome-4",
                        title: "Apply the GDLC",
                        titleAr: "طبّق دورة {{GDLC}}",
                        body: "Follow the Game Development Life Cycle to design, build, and pitch a complete multi-level platformer.",
                        bodyAr: "اتّبع دورة حياة تطوير الألعاب لتصميم وبناء وتقديم لعبة منصّات كاملة متعدّدة المستويات.",
                      },
                    ] : [
                      {
                        icon: iconCodeXml,
                        id: "g3-outcome-1",
                        title: "Program Interactive Apps",
                        titleAr: "برمج تطبيقات تفاعلية",
                        body: "Utilize App Lab to create functional, multi-screen digital experiences and games.",
                        bodyAr: "استخدم {{App Lab}} لإنشاء تجارب رقمية وألعاب وظيفية متعدّدة الشاشات.",
                      },
                      {
                        icon: iconBrick,
                        id: "g3-outcome-2",
                        title: "Master Event Logic",
                        titleAr: "أتقن منطق الأحداث",
                        body: "Learn to trigger specific actions and animations using events and listeners.",
                        bodyAr: "تعلّم تشغيل إجراءات ورسوم متحرّكة محدّدة باستخدام الأحداث والمستمعين.",
                      },
                      {
                        icon: iconDatabase,
                        id: "g3-outcome-3",
                        title: "Design with UI/UX",
                        titleAr: "صمّم بمنهج {{UI/UX}}",
                        body: "Wireframe user interfaces and apply design thinking to make apps visually appealing and easy to use.",
                        bodyAr: "ارسم مخطّطات الواجهات وطبّق التفكير التصميمي لجعل التطبيقات جذابة وسهلة الاستخدام.",
                      },
                      {
                        icon: iconController,
                        id: "g3-outcome-4",
                        title: "Code Smart Mechanics",
                        titleAr: "برمج ميكانيكا ذكية",
                        body: "Implement variables, lists, loops, and conditional (if-else) statements to build smart game rules.",
                        bodyAr: "نفّذ المتغيّرات والقوائم والحلقات وعبارات الشرط لبناء قواعد ألعاب ذكية.",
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
                        id="g3-tools-title"
                        as="span"
                        defaultValue="Game-Based Tech Stack"
                        valueAr="منظومة تقنية قائمة على الألعاب"
                        className="block"
                      />
                    </h2>
                    <EditableText
                      id="g3-tools-body"
                      as="p"
                      defaultValue="Learn computer science through play in tools students already love."
                      valueAr="تعلّم علم الحاسوب عبر اللعب في أدوات يحبّها الطلاب أصلاً."
                      className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    />
                  </div>

                  <div className={"grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mx-auto justify-center max-w-4xl"}>
                    {(isM2 ? [
                      {
                        id: "g3m2-tynker",
                        logo: tynkerLogo,
                        alt: "Tynker logo",
                        tint: "bg-primary-soft",
                        sizeClass: "max-h-[90%] max-w-[100%]",

                        title: "Tynker",
                        titleAr: "{{Tynker}}",
                        body: "A powerful visual programming platform used to build interactive web-based games with real physics, custom rigs, and dynamic animations.",
                        bodyAr: "منصّة برمجة بصرية قوية تُستخدم لبناء ألعاب ويب تفاعلية بفيزياء حقيقية وهياكل مخصّصة ورسوم متحرّكة ديناميكية.",
                      },
                      {
                        id: "g3m2-aicanva",
                        logo: logoPython,
                        alt: "AI & Canva",
                        tint: "bg-[#FCF9E5]",
                        title: "AI & Canva",
                        titleAr: "الذكاء الاصطناعي و{{Canva}}",
                        body: "Using AI tools to generate custom game backgrounds and utilizing Canva to build professional pitch presentations for the final launch.",
                        bodyAr: "استخدام أدوات الذكاء الاصطناعي لإنشاء خلفيات ألعاب مخصّصة واستخدام {{Canva}} لبناء عروض تقديمية احترافية للإطلاق النهائي.",
                      },
                    ] : [
                      {
                        id: "applab",
                        logo: logoCodeOrg,
                        alt: "Code.org App Lab logo",
                        tint: "bg-primary-soft",
                        title: "Code.org App Lab",
                        titleAr: "{{Code.org App Lab}}",
                        body: "A powerful, block-based programming environment where students design user interfaces and write event-driven code to build functional web apps.",
                        bodyAr: "بيئة برمجة قوية قائمة على الكتل يصمّم فيها الطلاب واجهات المستخدم ويكتبون شيفرة موجّهة بالأحداث لبناء تطبيقات وظيفية.",
                      },
                      {
                        id: "canva",
                        logo: logoPython,
                        alt: "Canva logo",
                        tint: "bg-[#FCF9E5]",
                        title: "Canva",
                        titleAr: "{{Canva}}",
                        body: "A creative design tool used to introduce young students to visual communication and professional presentation building.",
                        bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب الصغار بالتواصل البصري وبناء عروض تقديمية احترافية.",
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
                            className={`${(t as any).sizeClass ?? "max-h-[72%] max-w-[63%]"} object-scale-down`}

                          />
                        </div>
                        <div className="px-2 pb-2">
                          <EditableText
                            id={`g3-tool-${t.id}-title`}
                            as="h3"
                            defaultValue={t.title}
                            valueAr={t.titleAr}
                            className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                          />
                          <EditableText
                            id={`g3-tool-${t.id}-body`}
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
                      <EditableText id={isM2 ? "g3m2-path-title-1" : "g3-path-title-1"} as="span" defaultValue={isM2 ? "Three sections." : "Three modules."} valueAr={isM2 ? "ثلاثة أقسام." : "ثلاث وحدات."} className="block" />
                      <EditableText id={isM2 ? "g3m2-path-title-2" : "g3-path-title-2"} as="span" defaultValue={isM2 ? "A web platformer at the end." : "An arcade app at the end."} valueAr={isM2 ? "لعبة منصّات ويب في النهاية." : "تطبيق أركيد في النهاية."} className="block" />
                    </h2>
                    <EditableText
                      id={isM2 ? "g3m2-path-body" : "g3-path-body"}
                      as="p"
                      defaultValue={isM2 ? "From your first Tynker actor to a complete physics-based platformer game." : "From your first wireframe to a fully coded multi-screen arcade app."}
                      valueAr={isM2 ? "من أوّل عنصر في {{Tynker}} إلى لعبة منصّات كاملة قائمة على الفيزياء." : "من أوّل مخطّط واجهة إلى تطبيق أركيد مبرمج بالكامل متعدّد الشاشات."}
                      className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    />
                  </div>

                  <VerticalRoadmap modules={isM2 ? MODULES_M2 : MODULES} images={isM2 ? [iconFlowchart, iconController, iconG8Ai] : [g3Module01, g3Module02, g3Module03]} hideSubtitle />
                </div>
              </section>

              {/* SKILLS GAINED */}
              <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
                  <div className="text-center mb-12 sm:mb-16">
                    <EditableText
                      id="g3-skills-title"
                      as="h2"
                      defaultValue="More than just play."
                      valueAr="أكثر من مجرّد لعب."
                      className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
                    />
                    <EditableText
                      id="g3-skills-body"
                      as="p"
                      defaultValue="Every Grade 3 graduate leaves with sharp logic, design thinking, and the soft skills to ship and present their arcade apps."
                      valueAr="كلّ خرّيج صفّ ثالث يغادر بمنطق حادّ وتفكير تصميمي ومهارات شخصية تؤهّله لإطلاق تطبيقات الأركيد وعرضها."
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
                            id={`${isM2 ? "g3m2" : "g3"}-skill-${s.id}-title`}
                            as="h3"
                            defaultValue={s.title}
                            valueAr={s.titleAr}
                            className="text-lg font-semibold mb-2"
                          />
                          <EditableText
                            id={`${isM2 ? "g3m2" : "g3"}-skill-${s.id}-body`}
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
                            id={`${isM2 ? "g3m2" : "g3"}-softskill-${s.id}-title`}
                            as="h3"
                            defaultValue={s.title}
                            valueAr={s.titleAr}
                            className="text-lg font-semibold mb-2"
                          />
                          <EditableText
                            id={`${isM2 ? "g3m2" : "g3"}-softskill-${s.id}-body`}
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
                      <EditableText id={isM2 ? "g3m2-capstone-title-1" : "g3-capstone-title-1"} as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                      <EditableText id={isM2 ? "g3m2-capstone-title-2" : "g3-capstone-title-2"} as="span" defaultValue={isM2 ? "Codey Adventures." : "Play Quest Arcade."} valueAr={isM2 ? "مغامرات {{Codey}}." : "تطبيق {{Play Quest}} للأركيد."} className="block text-primary" />
                    </h2>
                    <EditableText
                      id={isM2 ? "g3m2-capstone-body" : "g3-capstone-body"}
                      as="p"
                      defaultValue={isM2 ? "By the end of this module, every student engineers a complete, physics-based platformer in Tynker and pitches it to an audience using Canva." : "By the end of this module, every student designs, codes, and proudly presents a multi-screen arcade app with custom mini-games built in App Lab."}
                      valueAr={isM2 ? "بنهاية هذه الوحدة، يهندس كلّ طالب لعبة منصّات كاملة قائمة على الفيزياء في {{Tynker}} ويقدّمها للجمهور باستخدام {{Canva}}." : "بنهاية الكورس، يصمّم كلّ طالب ويبرمج ويقدّم بفخر تطبيق أركيد متعدّد الشاشات يضمّ ألعاباً صغيرة مخصّصة مبنيّة في {{App Lab}}."}
                      className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                    />
                  </div>

                  {(() => {
                    const items = isM2 ? [
                      {
                        id: "g3m2-p1",
                        title: "Codey Adventures Game",
                        titleAr: "لعبة مغامرات {{Codey}}",
                        intro: "Students follow the GDLC to engineer a complete, physics-based platformer game in Tynker. Players guide Codey through interactive levels, utilizing gravity mechanics, overcoming obstacles, and navigating custom AI-generated backgrounds to reach the finish line.",
                        introAr: "يتّبع الطلاب دورة {{GDLC}} لهندسة لعبة منصّات كاملة قائمة على الفيزياء في {{Tynker}}. يقود اللاعبون {{Codey}} عبر مستويات تفاعلية، مستفيدين من آليّات الجاذبية، ومتغلّبين على العقبات، ومتنقّلين عبر خلفيات مخصّصة أنشأها الذكاء الاصطناعي للوصول إلى خطّ النهاية.",
                        bullets: [
                          "Physics-Based Platformer: Real gravity, velocity, and collisions drive every level.",
                          "AI-Generated Worlds: Backgrounds crafted with AI tools fuel each level's mood.",
                          "Multi-Level Design: A clear start, mid-game challenges, and a finish line.",
                        ],
                        bulletsAr: [
                          "لعبة منصّات قائمة على الفيزياء: جاذبية وسرعة وتصادمات حقيقية تحرّك كلّ مستوى.",
                          "عوالم من صنع الذكاء الاصطناعي: خلفيات مصمّمة بأدوات الذكاء الاصطناعي تُضفي أجواء كلّ مستوى.",
                          "تصميم متعدّد المستويات: بداية واضحة، وتحدّيات في منتصف اللعبة، وخطّ نهاية.",
                        ],
                        image: g3M2CapstoneImg,
                        exportImage: undefined as string | undefined,
                        alt: "'Codey Adventures' platformer preview",
                      },
                      {
                        id: "g3m2-p2",
                        title: "Pitch & Present",
                        titleAr: "العرض والتقديم",
                        intro: "Step into the spotlight. Students reflect on the Game Development Life Cycle and use Canva to confidently pitch their final platformer game to an audience.",
                        introAr: "اخطُ نحو الأضواء. يستعيد الطلاب دورة حياة تطوير الألعاب ويستخدمون {{Canva}} لتقديم لعبة المنصّات النهائية أمام الجمهور بثقة.",
                        bullets: [
                          "GDLC Reflection: Walk the audience through design, build, and test.",
                          "Canva Pitch Deck: Visual slides that bring the game's story to life.",
                        ],
                        bulletsAr: [
                          "تأمّل في دورة {{GDLC}}: خذ الجمهور في جولة عبر مراحل التصميم والبناء والاختبار.",
                          "عرض تقديمي على {{Canva}}: شرائح بصرية تُحيي قصّة اللعبة.",
                        ],
                        image: g3M2PitchImg,
                        exportImage: undefined as string | undefined,
                        alt: "Student presenting their Codey Adventures game on stage",
                      },
                    ] : [
                      {
                        id: "p1",
                        title: "Play Quest Arcade",
                        titleAr: "تطبيق {{Play Quest}} للأركيد",
                        intro: "Students build a mini 'PlayStation-style' mobile app! Featuring a welcome menu and functioning buttons that let users play custom-coded versions of Simon Says and Whack-a-Mole.",
                        introAr: "يبني الطلاب تطبيقاً محمولاً صغيراً بأسلوب {{PlayStation}}! يضمّ قائمة ترحيب وأزراراً وظيفية تتيح للمستخدمين لعب نسخ مخصّصة من {{Simon Says}} و{{Whack-a-Mole}}.",
                        bullets: [
                          "Welcome Menu: A polished home screen that routes users into each mini-game.",
                          "Custom Simon Says: Code the pattern, the sound cues, and the win condition.",
                          "Whack-a-Mole: Use events, lists, and timers to score every successful tap.",
                        ],
                        bulletsAr: [
                          "قائمة الترحيب: شاشة رئيسية أنيقة توجّه المستخدمين إلى كلّ لعبة صغيرة.",
                          "{{Simon Says}} مخصّصة: برمج النمط والمؤثّرات الصوتية وشرط الفوز.",
                          "{{Whack-a-Mole}}: استخدم الأحداث والقوائم والموقّتات لتسجيل كلّ نقرة ناجحة.",
                        ],
                        image: fitmeAppImg,
                        exportImage: fitmeAppStaticImg as string | undefined,
                        alt: "Play Quest Arcade preview",
                      },
                      {
                        id: "p2",
                        title: "Pitch & Present",
                        titleAr: "العرض والتقديم",
                        intro: "Step into the spotlight. Students use Canva to design visual slides, reflect on their coding journey, and proudly present their arcade app to parents.",
                        introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية، ويتأمّلون رحلتهم البرمجية، ويقدّمون بفخر تطبيق الأركيد أمام الأهل.",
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
                        alt: "Student presenting their arcade app on stage",
                      },
                    ];
                    return (
                      <div className="space-y-12 sm:space-y-16">
                        {items.map((p, idx) => {
                          const imageFirst = idx % 2 === 1;
                          const TextBlock = (
                            <div>
                              <EditableText
                                id={`g3-capstone-${p.id}-title`}
                                as="h3"
                                defaultValue={p.title}
                                valueAr={p.titleAr}
                                className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                              />
                              <EditableText
                                id={`g3-capstone-${p.id}-intro`}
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
                                      id={`g3-capstone-${p.id}-b${i}`}
                                      as="span"
                                      defaultValue={b}
                                      valueAr={p.bulletsAr[i]}
                                    />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                          const isGif = p.id === "p1" || p.id === "g3m2-p1";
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
                                  className="w-full h-full object-contain block"
                                />
                              ) : (
                                <EditableImage
                                  id={`g3-capstone-${p.id}-image`}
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

      </main>
    </>
  );
}

