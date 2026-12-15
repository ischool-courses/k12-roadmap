import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g4Module01 from "@/assets/g4-module-01-v2.png";
import g4Module02 from "@/assets/g4-module-02-v2.png";
import g4Module03 from "@/assets/g4-module-03-v2.png";
import g4M2Section01 from "@/assets/g4-m2-section-01.png";
import g4M2Section02 from "@/assets/g4-m2-section-02.png";
import g4M2Section03 from "@/assets/g4-m2-section-03.png";
import { Download } from "lucide-react";
import heroImg from "@/assets/g4-hero-v2.png";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g4-capstone-1-new.webp";
import fitmeAppStaticImg from "@/assets/g4-capstone-1-static.webp";
import pitchStageImg from "@/assets/g4-pitch-v2.png";
import pitchM2Img from "@/assets/g4-m2-pitch.webp";
import marioPreviewImg from "@/assets/g4-sneak.webp";
import chatquestImg from "@/assets/g4-m2-frosty-splash-app.webp";
import frostyCapstoneImg from "@/assets/g4-m2-frosty-splash-capstone.webp";
import chatgptLogo from "@/assets/g4-m2-chatgpt-logo.png";
import marioPreviewStaticImg from "@/assets/g4-sneak-static.webp";
import aiMlImg from "@/assets/g4-ai-ml-classifier-v2.png";
import aiVisionImg from "@/assets/g4-ai-vision-ocr-v2.png";
import g1CameraImg from "@/assets/g1-m2-camera.png";
import aiSpeechImg from "@/assets/g4-ai-speech-nlp-v2.png";
import logoPictoblox from "@/assets/g4-tool-1.png";
import logoCanva from "@/assets/g4-tool-2.webp";
import iconLesson from "@/assets/icons/lesson.svg";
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
import { LanguageProvider, useLang } from "@/components/i18n/LanguageContext";
import { Globe, Menu } from "lucide-react";
import { GradeNavDesktopItem, GradeNavMobileItem } from "@/components/GradeNavItem";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/grade-4")({
  head: () => ({
    meta: [
      { title: "Grade 4 — AI Explorer · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 4 AI Explorer journey: explore AI with PictoBlox using speech recognition, computer vision and machine learning, then create with generative AI.",
      },
      { property: "og:title", content: "Grade 4 — AI Explorer" },
      {
        property: "og:description",
        content:
          "From the Chickee Scream voice game to the Frosty Splash AI app.",
      },
    ],
  }),
  component: Grade4Page,
});

const TECH_SKILLS = [
  {
    id: "applied-ai",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Speech & Voice AI",
    titleAr: "الذكاء الاصطناعي الصوتي",
    body: "Use speech recognition, text-to-speech and loudness detection to build projects that listen and talk.",
    bodyAr: "استخدم التعرّف على الكلام وتحويل النص إلى كلام واكتشاف شدة الصوت لبناء مشاريع تستمع وتتحدث.",
  },
  {
    id: "core-logic",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Core Programming Logic",
    titleAr: "منطق البرمجة الأساسي",
    body: "Use variables, coordinates, conditionals, loops, lists and logical operators to power AI projects.",
    bodyAr: "استخدم المتغيّرات والإحداثيات والشروط والحلقات والقوائم والمعاملات المنطقية لتشغيل مشاريع الذكاء الاصطناعي.",
  },
  {
    id: "vision-ocr",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Computer Vision",
    titleAr: "الرؤية الحاسوبية",
    body: "Detect objects, faces and hands, and read handwritten text through the camera.",
    bodyAr: "اكتشف الأشياء والوجوه والأيدي، واقرأ النصوص المكتوبة بخط اليد عبر الكاميرا.",
  },
  {
    id: "speech",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Machine Learning",
    titleAr: "تعلّم الآلة",
    body: "Train models with data in Teachable Machine and PictoBlox, then test how they make predictions.",
    bodyAr: "درّب النماذج بالبيانات في {{Teachable Machine}} و{{PictoBlox}}، ثم اختبر كيف تتنبأ.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "algorithmic",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Algorithmic Problem Solving",
    titleAr: "حلّ المشكلات خوارزميًا",
    body: "Break challenges into clear, ordered steps that a computer can carry out.",
    bodyAr: "قسّم التحديات إلى خطوات واضحة ومرتبة يستطيع الحاسوب تنفيذها.",
  },
  {
    id: "hci",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Responsible AI Use",
    titleAr: "الاستخدام المسؤول للذكاء الاصطناعي",
    body: "Treat AI as a helpful tool, not a replacement for thinking, and follow safety tips when using it.",
    bodyAr: "تعامل مع الذكاء الاصطناعي كأداة مساعدة لا بديلًا عن التفكير، واتبع نصائح الأمان عند استخدامه.",
  },
  {
    id: "adapt",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Adaptability & Debugging",
    titleAr: "المرونة وتصحيح الأخطاء",
    body: "Follow a simple debugging process to find and fix bugs with patience and logic.",
    bodyAr: "اتبع خطوات بسيطة لتصحيح الأخطاء واكتشافها وإصلاحها بصبر ومنطق.",
  },
  {
    id: "present",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Presentation",
    titleAr: "العرض الرقمي",
    body: "Present your projects with Canva and organize your work on Padlet.",
    bodyAr: "اعرض مشاريعك باستخدام {{Canva}} ونظّم أعمالك على {{Padlet}}.",
  },
];

const MODULES = [
  {
    id: "g4m1",
    badge: "Module 01 · AI That Listens & Sees",
    badgeAr: "الوحدة 01 · ذكاء اصطناعي يستمع ويرى",
    title: "AI That Listens & Sees",
    titleAr: "ذكاء اصطناعي يستمع ويرى",
    body: "Meet AI through speech recognition and text-to-speech, discover how machines learn from data, and build your first object-detection project using loops.",
    bodyAr: "تعرّف على الذكاء الاصطناعي من خلال التعرّف على الكلام وتحويل النص إلى كلام، واكتشف كيف تتعلم الآلات من البيانات، وابنِ أول مشروع لاكتشاف الأشياء باستخدام الحلقات.",
    skill: "AI Foundations",
    lessons: [],
  },
  {
    id: "g4m2",
    badge: "Module 02 · Computer Vision & Machine Learning",
    badgeAr: "الوحدة 02 · الرؤية الحاسوبية وتعلّم الآلة",
    title: "Computer Vision & Machine Learning",
    titleAr: "الرؤية الحاسوبية وتعلّم الآلة",
    body: "Detect faces and build a face filter, read handwritten text, track hands, and train your own image classifier for a smart recycling game.",
    bodyAr: "اكتشف الوجوه وصمّم فلترًا للوجه، واقرأ النصوص المكتوبة بخط اليد، وتتبّع حركة اليد، ودرّب مصنّف الصور الخاص بك للعبة إعادة تدوير ذكية.",
    skill: "Computer Vision",
    lessons: [],
  },
  {
    id: "g4m3",
    badge: "Module 03 · Responsible AI & The Final Game",
    badgeAr: "الوحدة 03 · الذكاء الاصطناعي المسؤول واللعبة النهائية",
    title: "Responsible AI & The Final Game",
    titleAr: "الذكاء الاصطناعي المسؤول واللعبة النهائية",
    body: "Learn to use AI wisely, build the Chickee Scream game with voice and loudness controls, debug it like a programmer, and present it on stage.",
    bodyAr: "تعلّم استخدام الذكاء الاصطناعي بحكمة، وابنِ لعبة صرخة الكتكوت بالتحكم الصوتي وشدة الصوت، وصحّح أخطاءها كالمبرمجين، ثم اعرضها على المسرح.",
    skill: "Project Ownership",
    lessons: [],
  },
];

function Grade4Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade4PageInner />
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

function Grade4PageInner() {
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
        "grade-4-ai-explorer-curriculum.pdf",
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
        <GradePageTitle grade={4} />

        <section id="module-1" className="scroll-mt-24">
        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              
              <span className="inline-flex items-center module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4">{lang === "ar" ? "الوحدة 1 : مرحباً بالذكاء الاصطناعي" : "Module 1 : Hello AI"}</span>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g4-hero-title-1" as="span" defaultValue={"Explore AI"} valueAr={"استكشف الذكاء الاصطناعي"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g4-hero-title-2" as="span" defaultValue="with PictoBlox" valueAr="مع {{PictoBlox}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g4-hero-body"
                as="p"
                defaultValue="Students discover how AI learns from data and how it is used in everyday technology. They explore speech recognition, text-to-speech, computer vision, and object, face and hand detection, and train machine-learning models in PictoBlox while building programming, debugging and responsible AI skills."
                valueAr="يكتشف الطلاب كيف يتعلم الذكاء الاصطناعي من البيانات وكيف يُستخدم في التقنيات اليومية. يستكشفون التعرّف على الكلام وتحويل النص إلى كلام والرؤية الحاسوبية واكتشاف الأشياء والوجوه والأيدي، ويدرّبون نماذج تعلّم الآلة في {{PictoBlox}}، مع تنمية مهارات البرمجة وتصحيح الأخطاء والاستخدام المسؤول للذكاء الاصطناعي."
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
                    id="g4-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id="g4-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id="g4-hero-stat-2" as="span" defaultValue="AI-Powered Coding" valueAr="برمجة مدعومة بالذكاء الاصطناعي" />
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative inline-block w-full max-w-sm sm:max-w-md mx-auto">
                <EditableImage
                  id="g4-hero-image"
                  defaultSrc={heroImg}
                  alt="Grade 4 Hello AI hero"
                  width={1280}
                  height={960}
                  className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g4-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g4-hero-badge-title"
                    as="div"
                    defaultValue="Chickee Scream Game"
                    valueAr="لعبة صرخة الكتكوت"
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
                <EditableText id="g4-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g4-outcomes-title-2" as="span" defaultValue="One AI-ready coder." valueAr="مبرمج واحد جاهز للذكاء الاصطناعي." className="block" />
              </h2>
              <EditableText
                id="g4-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills that bridge programming logic and applied AI."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر منطق البرمجة والذكاء الاصطناعي التطبيقي."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g4-outcome-1",
                  title: "Discover How AI Learns",
                  titleAr: "اكتشف كيف يتعلم الذكاء الاصطناعي",
                  body: "Understand algorithms, data and machine learning, and how AI is used in everyday technology.",
                  bodyAr: "افهم الخوارزميات والبيانات وتعلّم الآلة، وكيف يُستخدم الذكاء الاصطناعي في التقنيات اليومية.",
                },
                {
                  icon: iconBrick,
                  id: "g4-outcome-2",
                  title: "Build AI That Sees",
                  titleAr: "ابنِ ذكاءً اصطناعيًا يرى",
                  body: "Program projects that detect objects, faces and hands and read text through the camera.",
                  bodyAr: "برمج مشاريع تكتشف الأشياء والوجوه والأيدي وتقرأ النصوص عبر الكاميرا.",
                },
                {
                  icon: iconDatabase,
                  id: "g4-outcome-3",
                  title: "Build AI That Listens",
                  titleAr: "ابنِ ذكاءً اصطناعيًا يستمع",
                  body: "Use speech recognition and text-to-speech to create voice-controlled projects.",
                  bodyAr: "استخدم التعرّف على الكلام وتحويل النص إلى كلام لإنشاء مشاريع يتحكم بها الصوت.",
                },
                {
                  icon: iconController,
                  id: "g4-outcome-4",
                  title: "Use AI Wisely",
                  titleAr: "استخدم الذكاء الاصطناعي بحكمة",
                  body: "Learn AI's limits and safety tips, and debug your projects like a programmer.",
                  bodyAr: "تعرّف على حدود الذكاء الاصطناعي ونصائح الأمان، وصحّح أخطاء مشاريعك كالمبرمجين.",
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
                  id="g4-tools-title"
                  as="span"
                  defaultValue="AI-Powered Tech Stack"
                  valueAr="منظومة تقنية مدعومة بالذكاء الاصطناعي"
                  className="block"
                />
              </h2>
              <EditableText
                id="g4-tools-body"
                as="p"
                defaultValue="Learn AI through hands-on coding with industry-leading creative tools."
                valueAr="تعلّم الذكاء الاصطناعي عبر البرمجة التطبيقية بأدوات إبداعية رائدة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto justify-items-center">
              {[
                {
                  id: "pictoblox",
                  image: logoPictoblox,
                  alt: "PictoBlox logo",
                  tint: "bg-primary-soft",
                  title: "PictoBlox",
                  titleAr: "{{PictoBlox}}",
                  body: "A block-coding platform packed with AI extensions, where students program speech recognition, text-to-speech, object, face and hand detection, text recognition and their own machine-learning models.",
                  bodyAr: "منصة برمجة بالكتل مليئة بإضافات الذكاء الاصطناعي، يبرمج فيها الطلاب التعرّف على الكلام وتحويل النص إلى كلام واكتشاف الأشياء والوجوه والأيدي والتعرّف على النصوص ونماذج تعلّم الآلة الخاصة بهم.",
                },
                {
                  id: "canva",
                  image: logoCanva,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool students use, together with Padlet, to present their coding projects and showcase what they created during the semester.",
                  bodyAr: "أداة تصميم إبداعية يستخدمها الطلاب، مع {{Padlet}}، لعرض مشاريعهم البرمجية وما أنجزوه خلال الفصل الدراسي.",
                },
              ].map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center`}>
                    <EditableImage
                      id={`g4-aiext-${t.id}-img`}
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
                      id={`g4-aiext-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g4-aiext-${t.id}-body`}
                      as="p"
                      defaultValue={t.body}
                      valueAr={t.bodyAr}
                      className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 sm:mt-16 text-center">
              <h3 className="text-[20px] sm:text-[24px] md:text-[30px] font-semibold tracking-tight leading-[1.25] mb-10 text-foreground">
                <EditableText
                  id="g4-aiext-title"
                  as="span"
                  defaultValue="Specialized AI Extensions Used"
                  valueAr="إضافات الذكاء الاصطناعي المتخصّصة المستخدمة"
                  className="block"
                />
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
              {[
                {
                  id: "ml-classifier",
                  image: aiMlImg,
                  alt: "Machine Learning & Image Classifier illustration",
                  tint: "bg-primary-soft",
                  title: "Machine Learning & Image Classifier",
                  titleAr: "تعلّم الآلة وتصنيف الصور",
                  body: "Students collect data, train their own models with Teachable Machine and PictoBlox, and test them, from a mood detector to a smart waste-sorting game.",
                  bodyAr: "يجمع الطلاب البيانات، ويدرّبون نماذجهم الخاصة باستخدام {{Teachable Machine}} و{{PictoBlox}}، ويختبرونها، بدءًا من كاشف المزاج وحتى لعبة فرز النفايات الذكية.",
                },
                {
                  id: "vision-ocr",
                  image: aiVisionImg,
                  alt: "Computer Vision & Text Recognition illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "Computer Vision & Text Recognition",
                  titleAr: "الرؤية الحاسوبية والتعرّف على النصوص",
                  body: "Object, face and hand detection plus text recognition let projects see the camera feed, follow a face with a filter, track hands and read handwritten words.",
                  bodyAr: "يتيح اكتشاف الأشياء والوجوه والأيدي والتعرّف على النصوص للمشاريع أن ترى صورة الكاميرا، وتتبع الوجه بفلتر، وتتتبّع حركة اليد، وتقرأ الكلمات المكتوبة بخط اليد.",
                },
                {
                  id: "speech-nlp",
                  image: aiSpeechImg,
                  alt: "Speech Recognition & Text-to-Speech illustration",
                  tint: "bg-[#FFF4F0]",
                  title: "Speech Recognition & Text-to-Speech",
                  titleAr: "التعرّف على الكلام وتحويل النص إلى كلام",
                  body: "Voice commands, AI voices and loudness detection let students build projects that listen, talk and react to sound, like the Chickee Scream game.",
                  bodyAr: "تتيح الأوامر الصوتية والأصوات المولّدة واكتشاف شدة الصوت للطلاب بناء مشاريع تستمع وتتحدث وتتفاعل مع الأصوات، مثل لعبة صرخة الكتكوت.",
                },
              ].map((t) => (
                <div
                  key={t.id}
                  className="group w-full max-w-sm rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center overflow-hidden`}>
                    <EditableImage
                      id={`g4-aiext-${t.id}-img`}
                      defaultSrc={t.image}
                      alt={t.alt}
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="px-2 pb-2 text-center">
                    <EditableText
                      id={`g4-aiext-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g4-aiext-${t.id}-body`}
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
                <EditableText id="g4-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g4-path-title-2" as="span" defaultValue="A smart AI project at the end." valueAr="مشروع ذكاء اصطناعي ذكي في النهاية." className="block" />
              </h2>
              <EditableText
                id="g4-path-body"
                as="p"
                defaultValue="From your first voice command to an AI game you control with sound."
                valueAr="من أول أمر صوتي إلى لعبة ذكاء اصطناعي تتحكم بها بصوتك."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={MODULES} images={[g4Module01, g4Module02, g4Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g4-skills-title"
                as="h2"
                defaultValue="More than just code."
                valueAr="أكثر من مجرّد شيفرة."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g4-skills-body"
                as="p"
                defaultValue="Every Grade 4 graduate leaves with applied AI skills, algorithmic logic, and the soft skills to share their interactive projects."
                valueAr="كلّ خرّيج صفّ رابع يغادر بمهارات ذكاء اصطناعي تطبيقية ومنطق خوارزمي ومهارات شخصية تؤهّله لمشاركة مشاريعه التفاعلية."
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
                      id={`g4-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g4-skill-${s.id}-body`}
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
                      id={`g4-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g4-softskill-${s.id}-body`}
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
                <EditableText id="g4-capstone-title-1" as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id="g4-capstone-title-2" as="span" defaultValue="Chickee Scream Game." valueAr="لعبة صرخة الكتكوت." className="block text-primary" />
              </h2>
              <EditableText
                id="g4-capstone-body"
                as="p"
                defaultValue="By the end of this module, every student combines code and AI to build, debug and present the Chickee Scream game, controlled by their voice."
                valueAr="بنهاية هذه الوحدة، يدمج كل طالب البرمجة والذكاء الاصطناعي لبناء لعبة صرخة الكتكوت وتصحيح أخطائها وعرضها، ويتحكم فيها بصوته."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Chickee Scream Game",
                  titleAr: "لعبة صرخة الكتكوت",
                  intro: "Students build the Chickee Scream game step by step: the game world, ground platforms, hazards and sensors, then voice and microphone controls for movement, jumping, special abilities, winning and losing.",
                  introAr: "يبني الطلاب لعبة صرخة الكتكوت خطوة بخطوة: عالم اللعبة والأرضيات والعوائق والمستشعرات، ثم التحكم بالصوت والميكروفون في الحركة والقفز والقدرات الخاصة وشروط الفوز والخسارة.",
                  bullets: [
                    "Speech Recognition: Use voice commands to control the chick.",
                    "Loudness Detection: Turn microphone volume into movement and jumps.",
                    "Game Logic: Use Touching Color blocks, sensors and hazards to decide who wins or loses.",
                  ],
                  bulletsAr: [
                    "التعرّف على الكلام: استخدم الأوامر الصوتية للتحكم في الكتكوت.",
                    "اكتشاف شدة الصوت: حوّل مستوى صوت الميكروفون إلى حركة وقفز.",
                    "منطق اللعبة: استخدم لبنات {{Touching Color}} والمستشعرات والعوائق لتحديد الفوز أو الخسارة.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "Chickee Scream Game preview",
                },
                {
                  id: "p2",
                  title: "Coding Stars on Stage!",
                  titleAr: "نجوم البرمجة على المسرح!",
                  intro: "Students debug and export their projects, present them creatively with Canva, and organize their semester's work on Padlet.",
                  introAr: "يصحّح الطلاب أخطاء مشاريعهم ويصدّرونها، ثم يعرضونها بطريقة إبداعية باستخدام {{Canva}}، وينظّمون أعمال الفصل الدراسي على {{Padlet}}.",
                  bullets: [
                    "Canva Slides: Show your AI game and explain how it works.",
                    "Padlet Portfolio: Organize and share everything you created this semester.",
                  ],
                  bulletsAr: [
                    "شرائح {{Canva}}: اعرض لعبتك واشرح كيف تعمل.",
                    "ملف {{Padlet}}: نظّم كل ما أنجزته هذا الفصل وشاركه.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their Chickee Scream game on stage",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g4-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g4-capstone-${p.id}-intro`}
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
                                id={`g4-capstone-${p.id}-b${i}`}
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
                            className="w-full h-full block object-fill"
                          />
                        ) : (
                          <EditableImage
                            id={`g4-capstone-${p.id}-image`}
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
                  id="g4-next-title-1"
                  as="span"
                  defaultValue="Level Up!"
                  valueAr="ارتقِ!"
                  className="block"
                />
                <EditableText
                  id="g4-next-title-2"
                  as="span"
                  defaultValue="Deeper AI, Bigger Projects"
                  valueAr="ذكاء اصطناعي أعمق، مشاريع أكبر"
                  className="block"
                />
              </h2>
              <EditableText
                id="g4-next-body"
                as="p"
                defaultValue="Where applied AI evolves into machine learning and real-time pose detection."
                valueAr="حيث يتطوّر الذكاء الاصطناعي التطبيقي إلى تعلّم آلي واكتشاف وضعيات لحظي."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  id: "n1",
                  step: "01",
                  title: "Natural Language Processing",
                  titleAr: "معالجة اللغة الطبيعية",
                  body: "Teach programs to understand and respond to human language.",
                  bodyAr: "علّم البرامج كيف تفهم اللغة البشرية وتستجيب لها.",
                },
                {
                  id: "n2",
                  step: "02",
                  title: "Machine Learning Training",
                  titleAr: "تدريب التعلّم الآلي",
                  body: "Train your own models to recognize patterns, images, and data.",
                  bodyAr: "درّب نماذجك للتعرّف على الأنماط والصور والبيانات.",
                },
                {
                  id: "n3",
                  step: "03",
                  title: "Functions & Data Lists",
                  titleAr: "الدوال وقوائم البيانات",
                  body: "Organize code with functions and manage data using lists.",
                  bodyAr: "نظّم الكود باستخدام الدوال وأدر البيانات عبر القوائم.",
                },
                {
                  id: "n4",
                  step: "04",
                  title: "Pose-Tracking Games",
                  titleAr: "ألعاب تتبّع الوضعيات",
                  body: "Build interactive games that respond to real-time body movements.",
                  bodyAr: "ابنِ ألعاباً تفاعلية تستجيب لحركات الجسم لحظيّاً.",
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
                      id={`g4-next-${m.id}-title`}
                      as="h3"
                      defaultValue={m.title}
                      valueAr={m.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-3 leading-snug text-foreground"
                    />
                    <EditableText
                      id={`g4-next-${m.id}-body`}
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
                    id="g4-sneak-title"
                    as="h3"
                    defaultValue="GPT Assistant"
                    valueAr="مساعد GPT"
                    className="text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.3] mb-4 text-primary"
                  />
                  <EditableText
                    id="g4-sneak-body"
                    as="p"
                    defaultValue="Get ready to build a smart app! Students will combine Natural Language Processing, machine learning, and advanced logic to create a multi-featured AI assistant featuring:"
                    valueAr="استعدّوا لبناء تطبيق ذكي! سيدمج الطلاب معالجة اللغة الطبيعية والتعلّم الآلي والمنطق المتقدّم لإنشاء مساعد ذكاء اصطناعي متعدّد الميزات، يتضمّن:"
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-5"
                  />
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g4-sneak-bullet-1"
                        as="span"
                        defaultValue="Smart Translation: Integrate real-time language translation and text-to-speech extensions."
                        valueAr="ترجمة ذكية: دمج الترجمة اللحظية للغات وإضافات تحويل النص إلى كلام."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g4-sneak-bullet-2"
                        as="span"
                        defaultValue="NLP Chatbots: Code intelligent conversational agents that understand and respond to user inputs."
                        valueAr="روبوتات محادثة بمعالجة اللغة الطبيعية: برمجة وكلاء محادثة أذكياء يفهمون مدخلات المستخدم ويستجيبون لها."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g4-sneak-bullet-3"
                        as="span"
                        defaultValue="Interactive Play: Use functions, lists, and advanced algorithms to create seamless app menus and mini-games."
                        valueAr="تفاعل ممتع: استخدام الدوال والقوائم والخوارزميات المتقدّمة لإنشاء قوائم تطبيق سلسة وألعاب مصغّرة."
                        className="text-muted-foreground"
                      />
                    </li>
                  </ul>
                </div>

                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-primary-soft">
                  <EditableImage
                    id="g4-sneak-image"
                    defaultSrc={marioPreviewImg}
                    exportSrc={marioPreviewStaticImg}
                    alt="AI Pose-Tracking Game preview"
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
  const tag = "Module 2 : Create Using Gen AI";
  const tagAr = "الوحدة 2 : الإبداع بالذكاء الاصطناعي التوليدي";
  const t = (en: string, ar: string) => (isAr ? ar : en);

  const tools = [
    {
      id: "pictoblox-ai",
      title: "PictoBlox + ChatGPT",
      titleAr: "{{PictoBlox}} + {{ChatGPT}}",
      body: "Block coding with the ChatGPT and NLP extensions, used to build an AI assistant with personalities, custom My Blocks, a text-classifier quiz and a sentiment analyzer.",
      bodyAr: "برمجة بالكتل مع إضافتَي {{ChatGPT}} ومعالجة اللغة الطبيعية، لبناء مساعد ذكي بشخصيات مختلفة ولبنات مخصصة ({{My Blocks}}) واختبار يصنّف الإجابات ومحلّل للمشاعر.",
      tint: "bg-primary-soft",
      icon: logoPictoblox,
      isImage: true,
    },
    {
      id: "nlp-chatgpt",
      title: "ChatGPT & Prompting",
      titleAr: "{{ChatGPT}} وكتابة الأوامر",
      body: "Students practise prompt engineering: giving context, defining the output and refining prompts, then use AI to generate images, app designs and games and check them for mistakes.",
      bodyAr: "يتدرّب الطلاب على هندسة الأوامر: تقديم السياق وتحديد المخرجات المطلوبة وتحسين الأوامر، ثم يستخدمون الذكاء الاصطناعي لتوليد الصور وتصاميم التطبيقات والألعاب ومراجعتها لاكتشاف الأخطاء.",
      tint: "bg-[#F0F4FF]",
      icon: chatgptLogo,
      isImage: true,
    },
    {
      id: "vision-audio",
      title: "Canva AI & CapCut",
      titleAr: "{{Canva AI}} و{{CapCut}}",
      body: "Creative AI tools for the Frosty Splash brand: a logo and social post, a promotional video, an AI voice-over and an AI-careers presentation.",
      bodyAr: "أدوات إبداعية بالذكاء الاصطناعي لعلامة {{Frosty Splash}}: شعار ومنشور للتواصل الاجتماعي، وفيديو ترويجي، وتعليق صوتي بالذكاء الاصطناعي، وعرض تقديمي عن وظائف الذكاء الاصطناعي.",
      tint: "bg-[#FFF4F0]",
      icon: logoCanva,
      isImage: true,
    },
  ];

  const outcomes = [
    { id: "o1", icon: iconCodeXml, title: "Understand Generative AI", titleAr: "افهم الذكاء الاصطناعي التوليدي", body: "Explain how Gen AI differs from traditional AI and how chatbots and image, video and voice generators learn from data.", bodyAr: "اشرح كيف يختلف الذكاء الاصطناعي التوليدي عن التقليدي، وكيف تتعلم روبوتات المحادثة ومولّدات الصور والفيديو والأصوات من البيانات." },
    { id: "o2", icon: iconBrick, title: "Prompt Like a Pro", titleAr: "اكتب الأوامر كالمحترفين", body: "Write clear, specific prompts with context and a defined output, then refine them for better results.", bodyAr: "اكتب أوامر واضحة ومحددة تتضمن السياق والمخرجات المطلوبة، ثم حسّنها للحصول على نتائج أفضل." },
    { id: "o3", icon: iconDatabase, title: "Understand Language & Emotions", titleAr: "افهم اللغة والمشاعر", body: "Use NLP and sentiment analysis in PictoBlox to build a smart quiz and a restaurant review analyzer.", bodyAr: "استخدم معالجة اللغة الطبيعية وتحليل المشاعر في {{PictoBlox}} لبناء اختبار ذكي ومحلّل لتقييمات المطاعم." },
    { id: "o4", icon: iconController, title: "Build & Brand with AI", titleAr: "ابنِ علامتك التجارية بالذكاء الاصطناعي", body: "Create a brand identity, promo video, voice-over, app and game for Frosty Splash, using AI responsibly.", bodyAr: "أنشئ هوية علامة تجارية وفيديو ترويجيًا وتعليقًا صوتيًا وتطبيقًا ولعبة لـ{{Frosty Splash}}، مع استخدام الذكاء الاصطناعي بمسؤولية." },
  ];

  const techSkills = [
    { id: "t1", title: "Prompt Engineering", titleAr: "هندسة الأوامر", body: "Give AI context, a clear task and a defined output, then refine prompts step by step.", bodyAr: "قدّم للذكاء الاصطناعي السياق والمهمة الواضحة والمخرجات المطلوبة، ثم حسّن الأوامر خطوة بخطوة.", icon: iconG5Syntax },
    { id: "t2", title: "NLP & Sentiment Analysis", titleAr: "معالجة اللغة وتحليل المشاعر", body: "Train a text classifier and detect positive, negative or neutral feelings in text.", bodyAr: "درّب مصنّفًا للنصوص، واكتشف المشاعر الإيجابية أو السلبية أو المحايدة في الجمل.", icon: iconG5Game },
    { id: "t3", title: "AI Image, Video & Voice", titleAr: "الصور والفيديو والأصوات بالذكاء الاصطناعي", body: "Generate pictures, promotional videos and natural-sounding voice-overs from prompts.", bodyAr: "ولّد الصور والفيديوهات الترويجية والتعليقات الصوتية الطبيعية من الأوامر النصية.", icon: iconG5Logic },
    { id: "t4", title: "AI App & Game Design", titleAr: "تصميم التطبيقات والألعاب بالذكاء الاصطناعي", body: "Use AI to create a first app version and a playable game, then review and improve them.", bodyAr: "استخدم الذكاء الاصطناعي لإنشاء النسخة الأولى من تطبيق ولعبة قابلة للعب، ثم راجعها وحسّنها.", icon: iconG5Debug },
  ];

  const softSkills = [
    { id: "s1", title: "Creative Branding", titleAr: "بناء العلامة التجارية بإبداع", body: "Turn an idea into a brand with a logo, style guide, posts and a clear message.", bodyAr: "حوّل فكرة إلى علامة تجارية بشعار ودليل للهوية ومنشورات ورسالة واضحة.", icon: iconG5Creative },
    { id: "s2", title: "Critical Review of AI", titleAr: "المراجعة النقدية للذكاء الاصطناعي", body: "Spot AI hallucinations and mistakes, and check AI-generated content before using it.", bodyAr: "اكتشف هلوسات الذكاء الاصطناعي وأخطاءه، وراجع المحتوى المولَّد قبل استخدامه.", icon: iconG5Resilience },
    { id: "s3", title: "Teamwork in Software Projects", titleAr: "العمل الجماعي في مشاريع البرمجيات", body: "Understand the software development life cycle and the roles that build an app together.", bodyAr: "افهم دورة حياة تطوير البرمجيات والأدوار التي يتعاون أصحابها لبناء التطبيق.", icon: iconG5Portfolio },
    { id: "s4", title: "AI Ethics", titleAr: "أخلاقيات الذكاء الاصطناعي", body: "Use AI honestly and responsibly so your creations stay original, fair and respectful.", bodyAr: "استخدم الذكاء الاصطناعي بأمانة ومسؤولية لتبقى إبداعاتك أصيلة وعادلة ومحترمة.", icon: iconG5Pitch },
  ];

  const MODULES_M2 = [
    { id: "g4m2-s1", badge: "Section 01 · Gen AI, Chatbots & Prompts", badgeAr: "القسم 01 · الذكاء التوليدي وروبوتات المحادثة والأوامر", title: "Gen AI, Chatbots & Prompts", titleAr: "الذكاء التوليدي وروبوتات المحادثة والأوامر", body: "Meet generative AI, build an AI assistant with personalities in PictoBlox, upgrade Dexter's chatbot with custom functions, and learn to talk to AI like a pro.", bodyAr: "تعرّف على الذكاء الاصطناعي التوليدي، وابنِ مساعدًا ذكيًا بشخصيات مختلفة في {{PictoBlox}}، وطوّر روبوت المحادثة {{Dexter}} بدوال مخصصة، وتعلّم التحدث مع الذكاء الاصطناعي كالمحترفين.", skill: "Advanced Logic & NLP", lessons: [] },
    { id: "g4m2-s2", badge: "Section 02 · Language, Images & Video", badgeAr: "القسم 02 · اللغة والصور والفيديو", title: "Language, Images & Video", titleAr: "اللغة والصور والفيديو", body: "Train a text classifier with NLP, analyze the feelings in reviews, generate images and a brand identity for Frosty Splash, then create its promotional video.", bodyAr: "درّب مصنّفًا للنصوص بمعالجة اللغة الطبيعية، وحلّل المشاعر في التقييمات، وولّد الصور والهوية البصرية لعلامة {{Frosty Splash}}، ثم أنشئ الفيديو الترويجي لها.", skill: "Machine Learning & Animation", lessons: [] },
    { id: "g4m2-s3", badge: "Section 03 · Voices, Apps & AI Careers", badgeAr: "القسم 03 · الأصوات والتطبيقات ووظائف الذكاء الاصطناعي", title: "Voices, Apps & AI Careers", titleAr: "الأصوات والتطبيقات ووظائف الذكاء الاصطناعي", body: "Add an AI voice-over, design the Frosty Splash app and maze game with AI, follow the software development life cycle, and present a new AI career.", bodyAr: "أضف تعليقًا صوتيًا بالذكاء الاصطناعي، وصمّم تطبيق {{Frosty Splash}} ولعبة المتاهة بمساعدة الذكاء الاصطناعي، واتبع دورة حياة تطوير البرمجيات، واعرض إحدى وظائف عصر الذكاء الاصطناعي.", skill: "ChatGPT & Vision Magic", lessons: [] },
  ];

  const capstones = [
    { id: "c1", title: "Frosty Splash AI App", titleAr: "تطبيق {{Frosty Splash}} الذكي", body: "Students design an AI-powered application for the Frosty Splash brand. Using generative AI tools and effective prompts, they create its logo, promotional video, voice-over, app screens and a simple maze game, reviewing every result responsibly.", bodyAr: "يصمم الطلاب تطبيقًا مدعومًا بالذكاء الاصطناعي لعلامة {{Frosty Splash}}. وباستخدام أدوات الذكاء الاصطناعي التوليدي والأوامر الفعّالة، ينشئون الشعار والفيديو الترويجي والتعليق الصوتي وشاشات التطبيق ولعبة متاهة بسيطة، مع مراجعة كل نتيجة بمسؤولية.", image: frostyCapstoneImg, alt: "Frosty Splash AI app home screen", fit: "contain" as const },
    { id: "c2", title: "Present & Explore AI Careers", titleAr: "العرض واستكشاف وظائف الذكاء الاصطناعي", body: "Students present their app and explain its purpose and features, then create a 4–5 slide presentation about an AI career with Canva AI and share it on their Padlet profile.", bodyAr: "يعرض الطلاب تطبيقهم ويشرحون هدفه ومميزاته، ثم ينشئون عرضًا من 4 إلى 5 شرائح عن إحدى وظائف الذكاء الاصطناعي باستخدام {{Canva AI}} ويشاركونه على صفحتهم في {{Padlet}}.", image: pitchM2Img, alt: "Student presenting their AI chatbot project on stage to an audience of parents", fit: "cover" as const },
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
              <span className="block text-foreground">{t("Create with", "أبدع باستخدام")}</span>
              <span className="block text-primary">{t("Generative AI", "الذكاء الاصطناعي التوليدي")}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {t(
                "Students explore generative AI and use AI tools to create chatbots, images, videos, voices, apps and games. They learn how AI understands language and emotions, practise prompt engineering, build a simple brand identity responsibly, and explore new careers in the AI era.",
                "يستكشف الطلاب الذكاء الاصطناعي التوليدي ويستخدمون أدواته لإنشاء روبوتات المحادثة والصور والفيديوهات والأصوات والتطبيقات والألعاب. يتعرّفون على كيفية فهم الذكاء الاصطناعي للغة والمشاعر، ويتدرّبون على هندسة الأوامر، ويبنون هوية بسيطة لعلامة تجارية بمسؤولية، ويستكشفون الوظائف الجديدة في عصر الذكاء الاصطناعي.",
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
              <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
              <span>{t("3 sections · 12 lessons · Generative AI", "3 أقسام · 12 درسًا · الذكاء الاصطناعي التوليدي")}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative inline-block w-full max-w-xs sm:max-w-sm mx-auto">
              <img
                src={chatquestImg}
                alt="Frosty Splash AI app home screen"
                className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                <div className="font-mono-eyebrow opacity-90 !text-accent-foreground">{t("Final Project", "المشروع النهائي")}</div>
                <div className="font-semibold text-lg leading-tight">{t("Frosty Splash AI App", "تطبيق Frosty Splash الذكي")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="bg-primary-soft/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
              <span className="block">{t("The Generative AI", "المنظومة التقنية")}</span>
              <span className="block text-primary">{t("Tech Stack.", "للذكاء الاصطناعي التوليدي.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "From block coding in PictoBlox to ChatGPT, Canva AI and CapCut: the generative AI tools students use to create, design and present.",
                "من البرمجة بالكتل في PictoBlox إلى ChatGPT وCanva AI وCapCut: أدوات الذكاء الاصطناعي التوليدي التي يستخدمها الطلاب للإبداع والتصميم والعرض.",
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
            {tools.map((tl) => (
              <div key={tl.id} className="group w-full max-w-sm rounded-3xl border border-border/60 bg-card p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className={`rounded-2xl ${tl.tint} h-44 mb-6 flex items-center justify-center text-6xl overflow-hidden`}>
                  {tl.isImage ? (
                    <img src={tl.icon as string} alt={tl.title} className="max-h-32 max-w-[80%] object-contain" />
                  ) : (
                    <span aria-hidden>{tl.icon}</span>
                  )}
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
              <span className="block">{t("From Curious Coder", "من مبرمج فضولي")}</span>
              <span className="block text-primary">{t("to Generative AI Creator.", "إلى مبدع بالذكاء الاصطناعي التوليدي.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Four real-world capabilities, from prompt engineering and language understanding to AI-made images, videos, voices and apps.",
                "أربع قدرات واقعية، من هندسة الأوامر وفهم اللغة إلى الصور والفيديوهات والأصوات والتطبيقات المصنوعة بالذكاء الاصطناعي.",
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
              <span className="block">{t("Three Sections.", "ثلاثة أقسام.")}</span>
              <span className="block">{t("One AI-powered app.", "تطبيق واحد مدعوم بالذكاء الاصطناعي.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "A guided journey from your first AI assistant and smart prompts to a branded AI app, ending with a look at new careers in the AI era.",
                "رحلة موجّهة من أول مساعد ذكي وأوامر ذكية إلى تطبيق ذكي لعلامة تجارية، تنتهي بنظرة على الوظائف الجديدة في عصر الذكاء الاصطناعي.",
              )}
            </p>
          </div>

          <VerticalRoadmap modules={MODULES_M2} images={[g4M2Section01, g4M2Section02, g4M2Section03]} hideSubtitle />
        </div>
      </section>


      <section style={{ backgroundColor: "#F7FAFF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
              <span className="block">{t("More than just prompts.", "أكثر من مجرّد أوامر.")}</span>
              <span className="block text-primary">{t("A toolkit for the AI era.", "حقيبة أدوات لعصر الذكاء الاصطناعي.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Every Grade 4 student leaves able to prompt, create and review with generative AI, plus the creativity and ethics to use it well.",
                "كل طالب في الصف الرابع يغادر قادرًا على كتابة الأوامر والإبداع والمراجعة بالذكاء الاصطناعي التوليدي، مع الإبداع والأخلاقيات اللازمة لاستخدامه جيدًا.",
              )}
            </p>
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
              <span className="block">{t("The Graduation Project", "مشروع التخرّج")}</span>
              <span className="block text-primary">{t("Frosty Splash AI App.", "تطبيق Frosty Splash الذكي.")}</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "By the end of this module, every student designs an AI-powered app for the Frosty Splash brand with generative AI tools and effective prompts, then presents its purpose and features.",
                "بنهاية هذه الوحدة، يصمم كل طالب تطبيقًا مدعومًا بالذكاء الاصطناعي لعلامة Frosty Splash باستخدام أدوات الذكاء الاصطناعي التوليدي والأوامر الفعّالة، ثم يعرض هدفه ومميزاته.",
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
                <div
                  style={{ maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 32px)" }}
                  className={`w-full mx-auto overflow-hidden rounded-3xl aspect-[40/27] ${c.fit === "contain" ? "bg-accent-soft" : ""}`}
                >
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full block ${c.fit === "contain" ? "object-contain" : "object-cover"}`}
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
