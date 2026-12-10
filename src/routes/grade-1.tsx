import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { ModuleTag } from "@/components/ModuleTag";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g1Module01 from "@/assets/g1-module-01-v2.png";
import g1Module02 from "@/assets/g1-module-02-v2.png";
import g1Module03 from "@/assets/g1-module-03-v2.png";
import { Download } from "lucide-react";
import heroImg from "@/assets/g1-hero-v4.webp";
import catchIBotsAsset from "@/assets/g1-m2-catch-ibots.webp";
const catchIBotsImg = catchIBotsAsset;
import catchIBotsGif from "@/assets/catch-ibots.webp";
import catchIBotsStaticImg from "@/assets/catch-ibots-static.png";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g1-capstone-1.webp";
import fitmeAppStaticImg from "@/assets/g1-capstone-1-static.webp";
import pitchStageImg from "@/assets/g1-pitch-v2.png";
import pitchStageM2Img from "@/assets/g1-m2-pitch.jpg";
import marioPreviewImg from "@/assets/g1-sneak.webp";
import marioPreviewStaticImg from "@/assets/g1-sneak-static.webp";
import logoPython from "@/assets/g1-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
import logoMblock from "@/assets/g1-tool-1.png";
import logoPictoBlox from "@/assets/g4-tool-1.png";
import logoCamera from "@/assets/g1-m2-camera.png";
import g1M2Module01 from "@/assets/g1-m2-module-01.webp";
import g1M2Module02 from "@/assets/g1-m2-module-02.png";
import g1M2Module03 from "@/assets/g1-m2-module-03.png";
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

export const Route = createFileRoute("/grade-1")({
  head: () => ({
    meta: [
      { title: "Grade 1 — Tech Explorers · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 1 Tech Explorers journey: build interactive games with Code.org while learning digital basics and block-based coding.",
      },
      { property: "og:title", content: "Grade 1 — Tech Explorers" },
      {
        property: "og:description",
        content:
          "A fun journey into the digital world: master basic computer skills and animate stories with code.",
      },
    ],
  }),
  component: Grade1Page,
});

const TECH_SKILLS = [
  {
    id: "literacy",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Digital Literacy",
    titleAr: "الثقافة الرقمية",
    body: "Use computers, mice, and the internet safely and confidently in everyday tasks.",
    bodyAr: "استخدم الحواسيب والفأرة والإنترنت بأمان وثقة في المهامّ اليومية.",
  },
  {
    id: "block",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Block-Based Coding",
    titleAr: "البرمجة بالكتل",
    body: "Drag and drop colorful code blocks to build sequences and solve fun puzzles.",
    bodyAr: "اسحب وأفلت كتل الشيفرة الملوّنة لبناء التسلسلات وحلّ الألغاز الممتعة.",
  },
  {
    id: "event",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Event Programming",
    titleAr: "برمجة الأحداث",
    body: "Trigger actions with clicks, keys, and interactions to make programs come alive.",
    bodyAr: "شغّل الإجراءات بالنقرات والمفاتيح والتفاعلات لإحياء البرامج.",
  },
  {
    id: "sprite",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Sprite Animation",
    titleAr: "تحريك الشخصيّات",
    body: "Customize and animate characters to create interactive digital scenes and stories.",
    bodyAr: "خصّص وحرّك الشخصيّات لإنشاء مشاهد وقصص رقمية تفاعلية.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "storytelling",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Creative Storytelling",
    titleAr: "السرد الإبداعي",
    body: "Imagine and build colorful digital stories with characters, scenes, and surprises.",
    bodyAr: "تخيّل وابنِ قصصاً رقمية ملوّنة بشخصيّات ومشاهد ومفاجآت.",
  },
  {
    id: "sequencing",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Logical Sequencing",
    titleAr: "التسلسل المنطقي",
    body: "Put steps in the right order to make code work the way you want.",
    bodyAr: "رتّب الخطوات بالترتيب الصحيح لتعمل الشيفرة كما تريد.",
  },
  {
    id: "visual",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Visual Communication",
    titleAr: "التواصل البصري",
    body: "Use color, layout, and images to share ideas clearly in digital designs.",
    bodyAr: "استخدم الألوان والتخطيط والصور لمشاركة الأفكار بوضوح في التصاميم الرقمية.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "التقديم بثقة",
    body: "Stand up, speak up, and proudly share your projects with parents and peers.",
    bodyAr: "قف بثقة وتحدّث وشارك مشاريعك بفخر أمام الأهل والأصدقاء.",
  },
];

const MODULES = [
  {
    id: "g1m1",
    badge: "Module 01 · The Digital World & Computer Basics",
    badgeAr: "الوحدة 01 · العالم الرقمي وأساسيات الحاسوب",
    title: "The Digital World & Computer Basics",
    titleAr: "العالم الرقمي وأساسيات الحاسوب",
    body: "Start at the very beginning. Students learn what technology is, how to safely operate a computer, use a mouse, and explore the internet.",
    bodyAr: "ابدأ من البداية. يتعلّم الطلاب ما هي التكنولوجيا، وكيفية تشغيل الحاسوب بأمان، واستخدام الفأرة، واستكشاف الإنترنت.",
    skill: "Digital Literacy",
    lessons: [],
  },
  {
    id: "g1m2",
    badge: "Module 02 · Magic with Sprite Lab",
    badgeAr: "الوحدة 02 · السحر مع {{Sprite Lab}}",
    title: "Magic with Sprite Lab",
    titleAr: "السحر مع {{Sprite Lab}}",
    body: "Dive into block coding! Students meet digital characters, customize their worlds, and program them to dance and move.",
    bodyAr: "اغطس في البرمجة بالكتل! يلتقي الطلاب بالشخصيّات الرقمية، ويخصّصون عوالمهم، ويبرمجونها لترقص وتتحرّك.",
    skill: "Block-Based Coding",
    lessons: [],
  },
  {
    id: "g1m3",
    badge: "Module 03 · Interactive Stories & The Grand Finale",
    badgeAr: "الوحدة 03 · القصص التفاعلية والخاتمة الكبرى",
    title: "Interactive Stories & The Grand Finale",
    titleAr: "القصص التفاعلية والخاتمة الكبرى",
    body: "Bring it all together. Code multiple sprites to interact, add sound effects, and design a presentation to showcase the final project.",
    bodyAr: "اجمع كلّ شيء معاً. برمج عدّة شخصيّات للتفاعل، وأضف المؤثّرات الصوتية، وصمّم عرضاً لإبراز المشروع النهائي.",
    skill: "Project Ownership",
    lessons: [],
  },
];

// ===== Module 2 datasets (AI Lab) =====
const TECH_SKILLS_M2 = [
  {
    id: "ai-tracking",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "AI Face & Hand Tracking",
    titleAr: "تتبّع الوجه واليد بالذكاء الاصطناعي",
    body: "Use the camera with AI to detect faces, emotions, and hand gestures in real time.",
    bodyAr: "استخدم الكاميرا مع الذكاء الاصطناعي للكشف عن الوجوه والمشاعر وإيماءات اليد في الوقت الفعلي.",
  },
  {
    id: "block-coding-m2",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Block-Based Coding",
    titleAr: "البرمجة بالكتل",
    body: "Drag and drop colorful blocks in PictoBlox Jr. to build interactive AI-powered programs.",
    bodyAr: "اسحب وأفلت الكتل الملوّنة في {{PictoBlox Jr.}} لبناء برامج تفاعلية مدعومة بالذكاء الاصطناعي.",
  },
  {
    id: "vars-loops",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Variables & Loops",
    titleAr: "المتغيّرات والحلقات",
    body: "Store answers in variables and use loops to repeat actions and keep scores updated.",
    bodyAr: "خزّن الإجابات في المتغيّرات واستخدم الحلقات لتكرار الإجراءات وتحديث النتائج باستمرار.",
  },
  {
    id: "broadcast",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Event Broadcasting",
    titleAr: "بثّ الأحداث",
    body: "Send broadcast messages between sprites to coordinate scene switches and game events.",
    bodyAr: "أرسل رسائل بثّ بين الشخصيّات لتنسيق تبديل المشاهد وأحداث اللعبة.",
  },
];

const SOFT_SKILLS_LIST_M2 = [
  {
    id: "creative-storytelling-m2",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Creative Storytelling",
    titleAr: "السرد الإبداعي",
    body: "Bring stories alive with custom sprites, dialogue, and dynamic scenes powered by code.",
    bodyAr: "أحيِ القصص بشخصيّات مخصّصة وحوارات ومشاهد ديناميكية مدعومة بالشيفرة.",
  },
  {
    id: "logical-sequencing-m2",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Logical Sequencing",
    titleAr: "التسلسل المنطقي",
    body: "Plan and order steps so AI-powered games and stories run exactly as intended.",
    bodyAr: "خطّط ورتّب الخطوات لتعمل الألعاب والقصص المدعومة بالذكاء الاصطناعي كما تريد تماماً.",
  },
  {
    id: "interactive-design",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Interactive Design",
    titleAr: "التصميم التفاعلي",
    body: "Design experiences where the player's face, voice, and hands shape the gameplay.",
    bodyAr: "صمّم تجارب يشكّل فيها وجه اللاعب وصوته ويداه سير اللعبة.",
  },
  {
    id: "confident-presentation-m2",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Confident Presentation",
    titleAr: "التقديم بثقة",
    body: "Use Canva slides to confidently pitch your AI game to parents and classmates.",
    bodyAr: "استخدم شرائح {{Canva}} لتقديم لعبتك المدعومة بالذكاء الاصطناعي بثقة أمام الأهل والزملاء.",
  },
];

const MODULES_M2 = [
  {
    id: "g1m2s1",
    badge: "Section 01 · Coding Foundations & Stories",
    badgeAr: "القسم 01 · أساسيات البرمجة والقصص",
    title: "Coding Foundations & Stories",
    titleAr: "أساسيات البرمجة والقصص",
    body: "Make stories come alive! Learn to add text, ask questions, and store answers using variables while mastering loops and repeat blocks.",
    bodyAr: "اجعل القصص تنبض بالحياة! تعلّم إضافة النصوص وطرح الأسئلة وتخزين الإجابات باستخدام المتغيّرات، وأتقن الحلقات وكتل التكرار.",
    skill: "Coding & Stories",
    lessons: [],
  },
  {
    id: "g1m2s2",
    badge: "Section 02 · Face Detection & Game Events",
    badgeAr: "القسم 02 · اكتشاف الوجه وأحداث الألعاب",
    title: "Face Detection & Game Events",
    titleAr: "اكتشاف الوجه وأحداث الألعاب",
    body: "Meet Artificial Intelligence! Use the camera to detect faces and emotions, and code sprites to react to clicks, touches, and broadcasts.",
    bodyAr: "تعرّف على الذكاء الاصطناعي! استخدم الكاميرا للكشف عن الوجوه والمشاعر، وبرمج الشخصيّات لتستجيب للنقرات واللمس ورسائل البثّ.",
    skill: "AI Face Detection",
    lessons: [],
  },
  {
    id: "g1m2s3",
    badge: "Section 03 · Hand Tracking & Multimedia",
    badgeAr: "القسم 03 · تتبّع اليد والوسائط المتعدّدة",
    title: "Hand Tracking & Multimedia",
    titleAr: "تتبّع اليد والوسائط المتعدّدة",
    body: "Play like magic! Control games using hand gestures, switch between different background scenes, and add fun sound effects.",
    bodyAr: "العب كالسحر! تحكّم في الألعاب بإيماءات اليد، وبدّل بين مشاهد الخلفية المختلفة، وأضف مؤثّرات صوتية ممتعة.",
    skill: "Hand Tracking",
    lessons: [],
  },
];

type ModuleMeta = { num: 1 | 2; short: string; full: string; fullAr: string };
const MODULE_NAV_ITEMS: ModuleMeta[] = [
  { num: 1, short: "M1", full: "Module 1 : Hello Tech", fullAr: "الوحدة 1 : مرحباً بالتقنية" },
  { num: 2, short: "M2", full: "Module 2 : AI Lab", fullAr: "الوحدة 2 : مختبر الذكاء الاصطناعي" },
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

function Grade1Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade1PageInner />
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

function Grade1PageInner() {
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
        "grade-1-tech-explorers-curriculum.pdf",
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
        <GradePageTitle grade={1} />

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
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-start">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <div className="flex justify-center lg:justify-start">
                <ModuleTag number={moduleNum as 1 | 2} name={isM2 ? "AI Lab" : "Hello Tech"} nameAr={isM2 ? "مختبر الذكاء الاصطناعي" : "مرحباً بالتقنية"} lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id={isM2 ? "g1m2-hero-title-1" : "g1-hero-title-1"} as="span" defaultValue={isM2 ? "Build AI Powered Games" : "Build Interactive Games"} valueAr={isM2 ? "ابنِ ألعاباً بالذكاء الاصطناعي" : "ابنِ ألعاباً تفاعلية"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id={isM2 ? "g1m2-hero-title-2" : "g1-hero-title-2"} as="span" defaultValue={isM2 ? "with PictoBlox Jr." : "with Code.org"} valueAr={isM2 ? "مع {{PictoBlox Jr.}}" : "مع {{Code.org}}"} className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id={isM2 ? "g1m2-hero-body" : "g1-hero-body"}
                as="p"
                defaultValue={isM2 ? "Meet super smart computers and see what AI can do! Students will make stories come alive with code, build games that keep score, and use their own face and hands to play like magic using advanced AI detection." : "Embark on a fun journey into the digital world. Students learn how technology helps us daily, master basic computer skills, and use colorful code blocks to bring their own interactive stories and characters to life."}
                valueAr={isM2 ? "تعرّف على الحواسيب فائقة الذكاء وشاهد ما يمكن للذكاء الاصطناعي فعله! يجعل الطلاب القصص تنبض بالحياة عبر الشيفرة، ويبنون ألعاباً تسجّل النقاط، ويستخدمون وجوههم وأيديهم للعب كالسحر باستخدام الكشف المتقدّم بالذكاء الاصطناعي." : "انطلق في رحلة ممتعة إلى العالم الرقمي. يتعلّم الطلاب كيف تساعدنا التكنولوجيا يوميّاً، ويتقنون مهارات الحاسوب الأساسية، ويستخدمون كتل الشيفرة الملوّنة لإحياء قصصهم وشخصيّاتهم التفاعلية."}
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
                    id="g1-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id={isM2 ? "g1m2-hero-stat-1" : "g1-hero-stat-1"} as="span" defaultValue={isM2 ? "3 sections · 12 lessons" : "3 modules · 12 lessons"} valueAr={isM2 ? "3 أقسام · 12 درساً" : "3 وحدات · 12 درساً"} />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id={isM2 ? "g1m2-hero-stat-2" : "g1-hero-stat-2"} as="span" defaultValue={isM2 ? "Intro to AI & Coding" : "Interactive Storytelling"} valueAr={isM2 ? "مقدّمة في الذكاء الاصطناعي والبرمجة" : "السرد التفاعلي"} />
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center h-full">
              <div className="relative inline-block w-full max-w-[260px] sm:max-w-xs md:max-w-sm mx-auto">
                <EditableImage
                  id={isM2 ? "g1m2-hero-image" : "g1-hero-image"}
                  defaultSrc={isM2 ? catchIBotsImg : heroImg}
                  alt={isM2 ? "Grade 1 AI Lab hero" : "Grade 1 Tech Explorers hero"}
                  className="w-full h-auto rounded-2xl drop-shadow-2xl"
                />


                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id={isM2 ? "g1m2-hero-badge-eyebrow" : "g1-hero-badge-eyebrow"}
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id={isM2 ? "g1m2-hero-badge-title" : "g1-hero-badge-title"}
                    as="div"
                    defaultValue={isM2 ? "Catch iBots AI Game" : "iBot Collector Game"}
                    valueAr={isM2 ? "لعبة {{Catch iBots}} بالذكاء الاصطناعي" : "لعبة جمع {{iBot}}"}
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
                <EditableText id="g1-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g1-outcomes-title-2" as="span" defaultValue="One curious explorer." valueAr="مستكشف واحد فضوليّ." className="block" />
              </h2>
              <EditableText
                id="g1-outcomes-body"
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
                  id: "g1m2-outcome-1",
                  title: "Discover Artificial Intelligence",
                  titleAr: "اكتشف الذكاء الاصطناعي",
                  body: "Learn how smart computers work by using the camera to detect faces, emotions, and hand signs.",
                  bodyAr: "تعلّم كيف تعمل الحواسيب الذكية باستخدام الكاميرا للكشف عن الوجوه والمشاعر وإشارات اليد.",
                },
                {
                  icon: iconBrick,
                  id: "g1m2-outcome-2",
                  title: "Code Interactive Stories",
                  titleAr: "برمج قصصاً تفاعلية",
                  body: "Use variables to store answers, add text to the screen, and create dynamic stories with custom sprites.",
                  bodyAr: "استخدم المتغيّرات لتخزين الإجابات، وأضف النصوص إلى الشاشة، وأنشئ قصصاً ديناميكية بشخصيّات مخصّصة.",
                },
                {
                  icon: iconDatabase,
                  id: "g1m2-outcome-3",
                  title: "Build Smart Games",
                  titleAr: "ابنِ ألعاباً ذكية",
                  body: "Master loops, broadcast messages, and scene switching to build games that track scores and respond to touch.",
                  bodyAr: "أتقن الحلقات ورسائل البثّ وتبديل المشاهد لبناء ألعاب تتبّع النقاط وتستجيب للّمس.",
                },
                {
                  icon: iconController,
                  id: "g1m2-outcome-4",
                  title: "Present with Confidence",
                  titleAr: "قدّم بثقة",
                  body: "Design a digital presentation using Canva and confidently pitch the final project to an audience.",
                  bodyAr: "صمّم عرضاً رقمياً باستخدام {{Canva}} وقدّم المشروع النهائي أمام الجمهور بثقة.",
                },
              ] : [
                {
                  icon: iconCodeXml,
                  id: "g1-outcome-1",
                  title: "Understand Daily Tech",
                  titleAr: "افهم التكنولوجيا اليومية",
                  body: "Explore exactly how technology, computers, and the internet help us in our everyday lives.",
                  bodyAr: "اكتشف بدقّة كيف تساعدنا التكنولوجيا والحواسيب والإنترنت في حياتنا اليومية.",
                },
                {
                  icon: iconBrick,
                  id: "g1-outcome-2",
                  title: "Master Digital Basics",
                  titleAr: "أتقن الأساسيات الرقمية",
                  body: "Learn essential computer skills, from turning on devices safely to navigating files and using a mouse.",
                  bodyAr: "تعلّم مهارات الحاسوب الأساسية، من تشغيل الأجهزة بأمان إلى تصفّح الملفات واستخدام الفأرة.",
                },
                {
                  icon: iconDatabase,
                  id: "g1-outcome-3",
                  title: "Intro to Block Coding",
                  titleAr: "مقدّمة في البرمجة بالكتل",
                  body: "Apply basic drag-and-drop coding blocks to build sequences, trigger events, and solve puzzles.",
                  bodyAr: "طبّق كتل البرمجة بالسحب والإفلات لبناء التسلسلات وتشغيل الأحداث وحلّ الألغاز.",
                },
                {
                  icon: iconController,
                  id: "g1-outcome-4",
                  title: "Animate Digital Stories",
                  titleAr: "حرّك القصص الرقمية",
                  body: "Utilize Sprite Lab to create, customize, and animate characters in interactive digital scenes.",
                  bodyAr: "استخدم {{Sprite Lab}} لإنشاء وتخصيص وتحريك الشخصيّات في مشاهد رقمية تفاعلية.",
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
                  id="g1-tools-title"
                  as="span"
                  defaultValue="Kid-Friendly Creative Stack"
                  valueAr="منظومة إبداعية مناسبة للأطفال"
                  className="block"
                />
              </h2>
              <EditableText
                id="g1-tools-body"
                as="p"
                defaultValue="Discover creative tools that turn imagination into interactive projects."
                valueAr="اكتشف أدوات إبداعية تحوّل الخيال إلى مشاريع تفاعلية."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className={isM2 ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto" : "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto"}>
              {(isM2 ? [
                {
                  id: "pictoblox-jr",
                  logo: logoPictoBlox,
                  alt: "PictoBlox Jr.",
                  tint: "bg-primary-soft",
                  title: "PictoBlox Jr.",
                  titleAr: "{{PictoBlox Jr.}}",
                  body: "A fun, block-based coding platform that introduces young learners to Artificial Intelligence through interactive, visual programming.",
                  bodyAr: "منصّة برمجة بالكتل ممتعة تُعرّف المتعلّمين الصغار بالذكاء الاصطناعي عبر البرمجة البصرية التفاعلية.",
                },
                {
                  id: "ai-vision",
                  logo: logoCamera,
                  alt: "AI Vision Technology",
                  tint: "bg-[#F0F4FF]",
                  title: "AI Vision Technology",
                  titleAr: "تقنية الرؤية بالذكاء الاصطناعي",
                  body: "Using the computer's camera to recognize faces, guess emotions, and track hand gestures to control digital characters like magic!",
                  bodyAr: "استخدام كاميرا الحاسوب للتعرّف على الوجوه وتخمين المشاعر وتتبّع إيماءات اليد للتحكّم في الشخصيّات الرقمية كالسحر!",
                },
                {
                  id: "canva-m2",
                  logo: logoPython,
                  alt: "Canva",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to introduce young students to visual communication, storytelling, and presentation building.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب الصغار بالتواصل البصري والسرد وبناء العروض التقديمية.",
                },
              ] : [
                {
                  id: "spritelab",
                  logo: logoMblock,
                  alt: "Code.org Sprite Lab",
                  tint: "bg-primary-soft",
                  title: "Code.org Sprite Lab",
                  titleAr: "{{Code.org Sprite Lab}}",
                  body: "A playful, highly visual block-coding environment where young learners can easily drag and drop commands to animate characters and build simple games.",
                  bodyAr: "بيئة برمجة بالكتل ممتعة وعالية البصرية، حيث يمكن للمتعلّمين الصغار سحب وإفلات الأوامر بسهولة لتحريك الشخصيّات وبناء ألعاب بسيطة.",
                },
                {
                  id: "canva",
                  logo: logoPython,
                  alt: "Canva",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to introduce students to digital art, presentation building, and visual communication.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب بالفنّ الرقمي وبناء العروض التقديمية والتواصل البصري.",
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
                      className={
                        t.id === "canva"
                          ? "max-h-[95%] max-w-[85%] object-contain"
                          : "max-h-[72%] max-w-[63%] object-contain"
                      }
                    />

                  </div>
                  <div className="px-2 pb-2">
                    <EditableText
                      id={`g1-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g1-tool-${t.id}-body`}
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
                <EditableText id="g1-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g1-path-title-2" as="span" defaultValue="A real game at the end." valueAr="لعبة حقيقية في النهاية." className="block" />
              </h2>
              <EditableText
                id="g1-path-body"
                as="p"
                defaultValue="From your first click to a fully animated interactive story."
                valueAr="من أوّل نقرة إلى قصّة تفاعلية متحرّكة بالكامل."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={isM2 ? MODULES_M2 : MODULES} images={isM2 ? [g1M2Module01, g1M2Module02, g1M2Module03] : [g1Module01, g1Module02, g1Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g1-skills-title"
                as="h2"
                defaultValue="More than just clicks."
                valueAr="أكثر من مجرّد نقرات."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g1-skills-body"
                as="p"
                defaultValue="Every Grade 1 graduate leaves with a balanced toolkit, digital confidence, and the soft skills to share their stories proudly."
                valueAr="كلّ خرّيج صفّ أوّل يغادر بمجموعة مهارات متوازنة، وثقة رقمية، ومهارات شخصية تؤهّله لمشاركة قصصه بفخر."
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
                      id={`${isM2 ? "g1m2" : "g1"}-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g1m2" : "g1"}-skill-${s.id}-body`}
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
                {(isM2 ? SOFT_SKILLS_LIST_M2 : SOFT_SKILLS_LIST).map((s) => (
                  <div
                    key={s.id}
                    className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full"
                  >
                    <div className="mb-4">{s.icon}</div>
                    <EditableText
                      id={`${isM2 ? "g1m2" : "g1"}-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`${isM2 ? "g1m2" : "g1"}-softskill-${s.id}-body`}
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
                <EditableText id="g1-capstone-title-1" as="span" defaultValue="The Grand Finale" valueAr="الخاتمة الكبرى" className="block" />
                <EditableText id="g1-capstone-title-2" as="span" defaultValue="Apply your logic to design, code, and play very interactive 2D games." valueAr="طبّق منطقك لتصميم وبرمجة ولعب ألعاب ثنائية الأبعاد تفاعلية للغاية." className="block text-primary" />
              </h2>
              <EditableText
                id="g1-capstone-body"
                as="p"
                defaultValue="By the end of this course, every student builds, codes, and plays very interactive 2D games to parents and peers."
                valueAr="بنهاية الكورس، يبني كلّ طالب ويبرمج ويلعب ألعاباً ثنائية الأبعاد تفاعلية للغاية أمام الأهل والأصدقاء."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = isM2 ? [
                {
                  id: "m2-p1",
                  title: "Catch IBots AI Game",
                  titleAr: "لعبة {{Catch iBots}} بالذكاء الاصطناعي",
                  intro: "Students combine all their skills to build a highly interactive game! Using AI hand tracking and face detection, players must physically move to catch digital iBots on screen while the game tracks their score.",
                  introAr: "يجمع الطلاب كلّ مهاراتهم لبناء لعبة تفاعلية للغاية! باستخدام تتبّع اليد واكتشاف الوجه بالذكاء الاصطناعي، على اللاعبين التحرّك جسدياً لالتقاط شخصيّات {{iBots}} الرقمية على الشاشة بينما تتبّع اللعبة نقاطهم.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: catchIBotsGif,
                  exportImage: catchIBotsStaticImg as string | undefined,
                  alt: "Catch iBots AI game preview",
                },
                {
                  id: "m2-p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students use Canva to design visual slides, reflect on their AI coding journey, and proudly present their 'Catch iBots' game to parents.",
                  introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية، ويستعيدون رحلتهم في برمجة الذكاء الاصطناعي، ويقدّمون بفخر لعبة {{Catch iBots}} أمام الأهل.",
                  bullets: [] as string[],
                  bulletsAr: [] as string[],
                  image: pitchStageM2Img,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their AI game on stage",
                },
              ] : [
                {
                  id: "p1",
                  title: "iBot Collector Game",
                  titleAr: "لعبة جمع {{iBot}}",
                  intro: "Time to play! Students use their new coding skills to build an interactive collection game. They program an iBot character to move around the screen, collect items, and keep track of their points using a real-time score counter.",
                  introAr: "حان وقت اللعب! يستخدم الطلاب مهاراتهم البرمجية الجديدة لبناء لعبة جمع تفاعلية. يبرمجون شخصية {{iBot}} للتحرّك على الشاشة وجمع العناصر وتتبّع النقاط باستخدام عدّاد لحظي.",
                  bullets: [
                    "Character Movement: Program the iBot to walk, jump, and react.",
                    "Collectibles: Place items across the screen for the iBot to pick up.",
                    "Live Scoring: Track every point with a real-time counter.",
                  ],
                  bulletsAr: [
                    "حركة الشخصية: برمج {{iBot}} ليمشي ويقفز ويتفاعل.",
                    "العناصر القابلة للجمع: ضع عناصر على الشاشة ليلتقطها {{iBot}}.",
                    "تسجيل النقاط الحيّ: تتبّع كلّ نقطة بعدّاد لحظي.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg as string | undefined,
                  alt: "iBot Collector game preview",
                },
                {
                  id: "p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students use Canva to design visual slides and proudly present their custom iBot Collector game to their parents and peers.",
                  introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية ويقدّمون بفخر لعبة جمع {{iBot}} المخصّصة أمام الأهل والأصدقاء.",
                  bullets: [
                    "Visual Slides: Build colorful Canva slides that tell the project story.",
                    "Confident Presentation: Practice speaking clearly and proudly on stage.",
                  ],
                  bulletsAr: [
                    "شرائح بصرية: ابنِ شرائح {{Canva}} ملوّنة تروي قصّة المشروع.",
                    "تقديم بثقة: تدرّب على التحدّث بوضوح وفخر على المسرح.",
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
                          id={`g1-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g1-capstone-${p.id}-intro`}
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
                                id={`g1-capstone-${p.id}-b${i}`}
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
                            id={`g1-capstone-${p.id}-image`}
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
                  id="g1-next-title-1"
                  as="span"
                  defaultValue="Level Up!"
                  valueAr="ارتقِ!"
                  className="block"
                />
                <EditableText
                  id="g1-next-title-2"
                  as="span"
                  defaultValue="Smarter Games, Bigger Adventures"
                  valueAr="ألعاب أذكى، مغامرات أكبر"
                  className="block"
                />
              </h2>
              <EditableText
                id="g1-next-body"
                as="p"
                defaultValue="Where playful clicks evolve into AI-powered creative projects."
                valueAr="حيث تتطوّر النقرات الممتعة إلى مشاريع إبداعية مدعومة بالذكاء الاصطناعي."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  id: "n1",
                  step: "01",
                  title: "Meet AI",
                  titleAr: "تعرّف على الذكاء الاصطناعي",
                  body: "Discover what AI is and how it can see, listen, and react to the world.",
                  bodyAr: "اكتشف ما هو الذكاء الاصطناعي وكيف يرى ويسمع ويتفاعل مع العالم.",
                },
                {
                  id: "n2",
                  step: "02",
                  title: "Code Your Story",
                  titleAr: "ابرمج قصّتك",
                  body: "Bring your own characters and scenes to life with interactive code.",
                  bodyAr: "أحيِ شخصيّاتك ومشاهدك الخاصّة بشيفرة تفاعلية.",
                },
                {
                  id: "n3",
                  step: "03",
                  title: "Smarter Games",
                  titleAr: "ألعاب أذكى",
                  body: "Add smart behaviors and surprises that make your games feel alive.",
                  bodyAr: "أضف سلوكيّات ذكية ومفاجآت تجعل ألعابك تبدو حيّة.",
                },
                {
                  id: "n4",
                  step: "04",
                  title: "Magic Controls",
                  titleAr: "تحكّم سحري",
                  body: "Use your hands and body to control characters using AI and the camera.",
                  bodyAr: "استخدم يديك وجسمك للتحكّم في الشخصيّات بالذكاء الاصطناعي والكاميرا.",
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
                      id={`g1-next-${m.id}-title`}
                      as="h3"
                      defaultValue={m.title}
                      valueAr={m.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-3 leading-snug text-foreground"
                    />
                    <EditableText
                      id={`g1-next-${m.id}-body`}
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
                    id="g1-sneak-title"
                    as="h3"
                    defaultValue="Catch iBots Game"
                    valueAr="لعبة اصطياد {{iBots}}"
                    className="text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.3] mb-4 text-primary"
                  />
                  <EditableText
                    id="g1-sneak-body"
                    as="p"
                    defaultValue="Step into the future! Next semester, students use AI and their device's camera to build interactive games controlled entirely by their physical body movements, featuring:"
                    valueAr="اخطُ نحو المستقبل! في الفصل القادم، يستخدم الطلاب الذكاء الاصطناعي وكاميرا الجهاز لبناء ألعاب تفاعلية يتحكّمون بها بحركات أجسامهم بالكامل، وتتضمّن:"
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-5"
                  />
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g1-sneak-bullet-1"
                        as="span"
                        defaultValue="AI Hand Tracking: Let the camera follow your hands in real time."
                        valueAr="تتبّع اليد بالذكاء الاصطناعي: اجعل الكاميرا تتبع يديك لحظيّاً."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g1-sneak-bullet-2"
                        as="span"
                        defaultValue="Gesture Controls: Move characters with simple, natural gestures."
                        valueAr="تحكّم بالإيماءات: حرّك الشخصيّات بإيماءات بسيطة وطبيعية."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g1-sneak-bullet-3"
                        as="span"
                        defaultValue="Physical Computing: Connect digital play with real-world movement."
                        valueAr="الحوسبة الفيزيائية: اربط اللعب الرقمي بالحركة الحقيقية."
                        className="text-muted-foreground"
                      />
                    </li>
                  </ul>
                </div>

                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-primary-soft">
                  <EditableImage
                    id="g1-sneak-image"
                    defaultSrc={marioPreviewImg}
                    exportSrc={marioPreviewStaticImg}
                    alt="Catch iBots game preview"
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
