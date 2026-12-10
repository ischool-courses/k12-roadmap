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
import chatquestImg from "@/assets/g4-m2-chatquest.webp";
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
          "Grade 4 AI Explorer journey: explore AI with PictoBlox using computer vision, OCR, and speech recognition.",
      },
      { property: "og:title", content: "Grade 4 — AI Explorer" },
      {
        property: "og:description",
        content:
          "Demystify AI with PictoBlox — build interactive projects with computer vision and speech recognition.",
      },
    ],
  }),
  component: Grade4Page,
});

const TECH_SKILLS = [
  {
    id: "ai",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Applied Artificial Intelligence",
    titleAr: "الذكاء الاصطناعي التطبيقي",
    body: "Use AI extensions to build projects that see, read, and listen in the real world.",
    bodyAr: "استخدم إضافات الذكاء الاصطناعي لبناء مشاريع ترى وتقرأ وتستمع في العالم الحقيقي.",
  },
  {
    id: "logic",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Core Programming Logic",
    titleAr: "منطق البرمجة الأساسي",
    body: "Master algorithms, loops, conditionals, and variables to power interactive programs.",
    bodyAr: "أتقن الخوارزميات والحلقات والشروط والمتغيّرات لتشغيل برامج تفاعلية.",
  },
  {
    id: "vision",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Computer Vision & OCR",
    titleAr: "الرؤية الحاسوبية والتعرّف الضوئي",
    body: "Train the camera to detect objects and read text using computer vision and OCR.",
    bodyAr: "درّب الكاميرا للكشف عن الأشياء وقراءة النصوص باستخدام الرؤية الحاسوبية والتعرّف الضوئي.",
  },
  {
    id: "speech",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Speech Recognition",
    titleAr: "التعرّف على الكلام",
    body: "Give programs the power to listen and respond to spoken commands.",
    bodyAr: "امنح البرامج القدرة على الاستماع والاستجابة للأوامر المنطوقة.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "problem",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Algorithmic Problem Solving",
    titleAr: "حلّ المشكلات الخوارزمي",
    body: "Break challenges into clear, ordered steps that a computer can carry out.",
    bodyAr: "قسّم التحدّيات إلى خطوات واضحة ومرتّبة يستطيع الحاسوب تنفيذها.",
  },
  {
    id: "hci",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Human-Computer Interaction",
    titleAr: "التفاعل بين الإنسان والحاسوب",
    body: "Design projects that connect naturally with people through voice, sight, and motion.",
    bodyAr: "صمّم مشاريع تتواصل بشكل طبيعي مع الناس عبر الصوت والرؤية والحركة.",
  },
  {
    id: "adapt",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Adaptability & Debugging",
    titleAr: "المرونة وتصحيح الأخطاء",
    body: "Stay resilient when programs misbehave and learn to fix issues with patience and logic.",
    bodyAr: "ابقَ مرناً عند تعطّل البرامج وتعلّم إصلاح المشكلات بصبر ومنطق.",
  },
  {
    id: "presentation",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Digital Presentation",
    titleAr: "العرض الرقمي",
    body: "Design slides and confidently share your AI projects with an audience.",
    bodyAr: "صمّم الشرائح وشارك مشاريع الذكاء الاصطناعي بثقة أمام الجمهور.",
  },
];

const MODULES = [
  {
    id: "g4m1",
    badge: "Module 01 · Machine Learning & Data Foundations",
    badgeAr: "الوحدة 01 · تعلّم الآلة وأساسيات البيانات",
    title: "Machine Learning & Data Foundations",
    titleAr: "تعلّم الآلة وأساسيات البيانات",
    body: "Discover how AI behaves like us. Learn the Machine Learning process by training on different data types (Images, Text, Audio) and build your first Image Classifier and Hand-Pose projects.",
    bodyAr: "اكتشف كيف يتصرّف الذكاء الاصطناعي مثلنا. تعلّم عملية {{Machine Learning}} من خلال التدريب على أنواع بيانات مختلفة (صور، نصوص، صوت) وابنِ أوّل مشاريعك في تصنيف الصور وتتبّع وضعية اليد.",
    skill: "Machine Learning",
    lessons: [],
  },
  {
    id: "g4m2",
    badge: "Module 02 · The AI Senses (Sight & Sound)",
    badgeAr: "الوحدة 02 · حواس الذكاء الاصطناعي (البصر والصوت)",
    title: "The AI Senses (Sight & Sound)",
    titleAr: "حواس الذكاء الاصطناعي (البصر والصوت)",
    body: "Give your code senses! Explore Object Detection to build voice assistants and interactive games that use randomness and computer vision to react to the world.",
    bodyAr: "امنح شيفرتك حواسّاً! استكشف اكتشاف الأشياء والتعرّف على الكلام لبناء مساعدات صوتية وألعاب تفاعلية تستخدم العشوائية والرؤية الحاسوبية للتفاعل مع العالم.",
    skill: "Computer Vision & Speech",
    lessons: [],
  },
  {
    id: "g4m3",
    badge: "Module 03 · Advanced Vision & Conversational AI",
    badgeAr: "الوحدة 03 · الرؤية المتقدّمة والذكاء الاصطناعي الحواري",
    title: "Advanced Vision & Conversational AI",
    titleAr: "الرؤية المتقدّمة والذكاء الاصطناعي الحواري",
    body: "Master the future of tech. Explore Face Recognition and OCR (Text Recognition) before diving into Prompt Engineering to understand and build logic for real Chatbots like ChatGPT.",
    bodyAr: "أتقن مستقبل التقنية. استكشف التعرّف على الوجوه والتعرّف الضوئي على النصوص ({{OCR}}) قبل الغوص في هندسة الأوامر ({{Prompt Engineering}}) لفهم وبناء منطق محادثات حقيقية مثل {{ChatGPT}}.",
    skill: "Conversational AI",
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
              
              <span className="inline-flex items-center module-chip rounded-full px-4 py-1 text-sm font-medium w-fit mb-4">Module 1 : Hello AI</span>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g4-hero-title-1" as="span" defaultValue={"Explore AI"} valueAr={"استكشف الذكاء الاصطناعي"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g4-hero-title-2" as="span" defaultValue="with PictoBlox" valueAr="مع {{PictoBlox}}" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g4-hero-body"
                as="p"
                defaultValue="Demystify the future! Students bridge the gap between core programming concepts and Artificial Intelligence. They will build smart, interactive projects that can see, read, and listen using computer vision and speech recognition."
                valueAr="افكّ شيفرة المستقبل! يجسر الطلاب الفجوة بين مفاهيم البرمجة الأساسية والذكاء الاصطناعي، ويبنون مشاريع ذكية تفاعلية تستطيع الرؤية والقراءة والاستماع باستخدام الرؤية الحاسوبية والتعرّف على الكلام."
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
                  alt="Grade 2 Code & Craft hero"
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
                  title: "Understand Core Logic",
                  titleAr: "افهم المنطق الأساسي",
                  body: "Master foundational programming concepts including algorithms, loops, conditionals, and variables.",
                  bodyAr: "أتقن مفاهيم البرمجة الأساسية بما فيها الخوارزميات والحلقات والشروط والمتغيّرات.",
                },
                {
                  icon: iconBrick,
                  id: "g4-outcome-2",
                  title: "Explore AI Branches",
                  titleAr: "استكشف فروع الذكاء الاصطناعي",
                  body: "Demystify key fields of Artificial Intelligence, including computer vision, OCR, and speech recognition.",
                  bodyAr: "افكّ غموض المجالات الرئيسية للذكاء الاصطناعي، بما فيها الرؤية الحاسوبية والتعرّف الضوئي والتعرّف على الكلام.",
                },
                {
                  icon: iconDatabase,
                  id: "g4-outcome-3",
                  title: "Build Smart Projects",
                  titleAr: "ابنِ مشاريع ذكية",
                  body: "Create interactive, AI-based applications using the PictoBlox environment.",
                  bodyAr: "أنشئ تطبيقات تفاعلية مبنيّة على الذكاء الاصطناعي باستخدام بيئة {{PictoBlox}}.",
                },
                {
                  icon: iconController,
                  id: "g4-outcome-4",
                  title: "Design with Data",
                  titleAr: "صمّم بالبيانات",
                  body: "Utilize different data types, arithmetic operators, and coordinate systems to build functional tools.",
                  bodyAr: "استخدم أنواع البيانات المختلفة والعوامل الحسابية وأنظمة الإحداثيات لبناء أدوات وظيفية.",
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
                  body: "An advanced block-coding platform packed with real-world AI extensions, allowing students to easily program computer vision, speech recognition, and machine learning models.",
                  bodyAr: "منصّة برمجة بالكتل متقدّمة مليئة بإضافات الذكاء الاصطناعي الواقعية، تتيح للطلاب برمجة الرؤية الحاسوبية والتعرّف على الكلام ونماذج التعلّم الآلي بسهولة.",
                },
                {
                  id: "canva",
                  image: logoCanva,
                  alt: "Canva logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Canva",
                  titleAr: "{{Canva}}",
                  body: "A creative design tool used to introduce students to visual communication, digital art, and professional presentation building.",
                  bodyAr: "أداة تصميم إبداعية تُستخدم لتعريف الطلاب بالتواصل البصري والفنّ الرقمي وبناء العروض التقديمية الاحترافية.",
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
                  body: "A powerful module where students learn the full AI cycle. They collect data, train their own custom models, and test them to create apps that can recognize specific images and objects.",
                  bodyAr: "وحدة قويّة يتعلّم فيها الطلاب دورة الذكاء الاصطناعي الكاملة. يجمعون البيانات ويدرّبون نماذجهم المخصّصة ويختبرونها لإنشاء تطبيقات تستطيع التعرّف على صور وأشياء محدّدة.",
                },
                {
                  id: "vision-ocr",
                  image: aiVisionImg,
                  alt: "Computer Vision & OCR illustration",
                  tint: "bg-[#F0F4FF]",
                  title: "Computer Vision & OCR (Text Recognition)",
                  titleAr: "الرؤية الحاسوبية والتعرّف الضوئي على النصوص",
                  body: "This extension gives the computer 'eyes'. Students program projects that can detect real-world objects in the camera feed and use Optical Character Recognition to read printed and handwritten text.",
                  bodyAr: "تمنح هذه الإضافة الحاسوب 'عيوناً'. يبرمج الطلاب مشاريع تستطيع اكتشاف الأشياء في تغذية الكاميرا واستخدام التعرّف الضوئي على الحروف لقراءة النصوص المطبوعة والمكتوبة بخط اليد.",
                },
                {
                  id: "speech-nlp",
                  image: aiSpeechImg,
                  alt: "Speech Recognition & NLP illustration",
                  tint: "bg-[#FFF4F0]",
                  title: "Speech Recognition & NLP",
                  titleAr: "التعرّف على الكلام ومعالجة اللغات الطبيعية",
                  body: "Turning voice into action! Students use these tools to build voice-controlled assistants and chatbots that can listen to human speech, understand intent, and respond in real-time.",
                  bodyAr: "تحويل الصوت إلى فعل! يستخدم الطلاب هذه الأدوات لبناء مساعدات صوتية وروبوتات محادثة تستطيع الاستماع إلى الكلام البشري وفهم القصد والاستجابة في الوقت الفعلي.",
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
                defaultValue="From your first algorithm to interactive AI applications that see and listen."
                valueAr="من أوّل خوارزمية إلى تطبيقات ذكاء اصطناعي تفاعلية ترى وتستمع."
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
                defaultValue="By the end of this course, every student combines code and AI to build and proudly present a fully interactive, voice-controlled game."
                valueAr="بنهاية الكورس، يدمج كلّ طالب البرمجة والذكاء الاصطناعي لبناء وعرض لعبة تفاعلية بالكامل يتحكّم بها الصوت بفخر."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Chickee Scream Game",
                  titleAr: "لعبة صرخة الكتكوت",
                  intro: "Bring it all together! Combine programming logic with AI skills to build a highly interactive game controlled entirely by sound, using loudness sensors and speech recognition.",
                  introAr: "اجمع كلّ شيء معاً! ادمج منطق البرمجة مع مهارات الذكاء الاصطناعي لبناء لعبة تفاعلية للغاية يتحكّم بها الصوت بالكامل باستخدام مستشعرات الصوت والتعرّف على الكلام.",
                  bullets: [
                    "Loudness Sensors: Detect sound volume to drive game mechanics.",
                    "Speech Recognition: Use voice commands to control gameplay.",
                    "Interactive Logic: Combine AI inputs with code to create reactive games.",
                  ],
                  bulletsAr: [
                    "مستشعرات الصوت: اكتشف مستوى الصوت لتشغيل ميكانيكا اللعبة.",
                    "التعرّف على الكلام: استخدم الأوامر الصوتية للتحكّم باللعب.",
                    "منطق تفاعلي: ادمج مدخلات الذكاء الاصطناعي مع الشيفرة لإنشاء ألعاب تفاعلية.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "Chickee Scream Game preview",
                },
                {
                  id: "p2",
                  title: "Pitch & Present",
                  titleAr: "العرض والتقديم",
                  intro: "Step into the spotlight. Students use Canva to design visual slides and proudly present their voice-controlled game to their parents and peers.",
                  introAr: "اخطُ نحو الأضواء. يستخدم الطلاب {{Canva}} لتصميم شرائح بصرية ويقدّمون بفخر لعبتهم التي يتحكّم بها الصوت أمام الأهل والأقران.",
                  bullets: [
                    "Visual Slides: Design Canva slides that showcase your AI project.",
                    "Coding Reflection: Highlight favorite AI moments and breakthroughs.",
                  ],
                  bulletsAr: [
                    "شرائح بصرية: صمّم شرائح {{Canva}} تعرض مشروع الذكاء الاصطناعي.",
                    "تأمّل برمجي: أبرز لحظات الذكاء الاصطناعي المفضّلة ولحظات الاختراق.",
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
  const tag = "Module 2 : Smart Talk";
  const tagAr = "الوحدة 2 : الحديث الذكي";
  const t = (en: string, ar: string) => (isAr ? ar : en);

  const tools = [
    {
      id: "pictoblox-ai",
      title: "PictoBlox AI",
      titleAr: "PictoBlox AI",
      body: "Using advanced block-based extensions to train machine learning models, synchronize animations, and build intelligent conversational interfaces.",
      bodyAr: "استخدام إضافات المكعّبات المتقدّمة لتدريب نماذج التعلّم الآلي، ومزامنة الحركات، وبناء واجهات محادثة ذكية.",
      tint: "bg-primary-soft",
      icon: logoPictoblox,
      isImage: true,
    },
    {
      id: "nlp-chatgpt",
      title: "NLP & ChatGPT",
      titleAr: "NLP و ChatGPT",
      body: "Discovering how computers understand human language. Students integrate real Large Language Models to allow their chatbots to answer questions dynamically.",
      bodyAr: "اكتشاف كيف يفهم الحاسوب لغة البشر. يدمج الطلاب نماذج لغوية كبيرة حقيقية ليُجيب روبوت المحادثة عن الأسئلة ديناميكيًا.",
      tint: "bg-[#F0F4FF]",
      icon: chatgptLogo,
      isImage: true,
    },
    {
      id: "vision-audio",
      title: "Computer Vision & Audio",
      titleAr: "الرؤية الحاسوبية والصوت",
      body: "Utilizing the device camera for human body detection and programming Text-to-Speech and real-time translation features.",
      bodyAr: "استخدام كاميرا الجهاز لاكتشاف حركة الجسم البشري وبرمجة ميزات تحويل النص إلى كلام والترجمة الفورية.",
      tint: "bg-[#FFF4F0]",
      icon: g1CameraImg,
      isImage: true,
    },
  ];

  const outcomes = [
    { id: "o1", icon: iconCodeXml, title: "Master Advanced Logic", titleAr: "إتقان المنطق المتقدّم", body: "Organize data using Lists and streamline code by creating and calling custom Functions with parameters.", bodyAr: "تنظيم البيانات بالقوائم واختصار الشيفرة عبر بناء واستدعاء دوال مخصّصة بمعاملات." },
    { id: "o2", icon: iconBrick, title: "Understand Machine Learning", titleAr: "فهم التعلّم الآلي", body: "Train, test, and implement AI models, exploring the real-world applications of Natural Language Processing.", bodyAr: "تدريب واختبار وتطبيق نماذج الذكاء الاصطناعي واستكشاف تطبيقات معالجة اللغة الطبيعية في الواقع." },
    { id: "o3", icon: iconDatabase, title: "Build Interactive AI", titleAr: "بناء ذكاء تفاعلي", body: "Program the computer to detect body movements, translate languages, and speak using Text-to-Speech tools.", bodyAr: "برمجة الحاسوب لاكتشاف حركات الجسم وترجمة اللغات والتحدّث عبر أدوات تحويل النص إلى كلام." },
    { id: "o4", icon: iconController, title: "Engineer a Smart Chatbot", titleAr: "هندسة روبوت محادثة ذكي", body: "Combine APIs, animation, and logic to build a functional ChatGPT-powered virtual assistant.", bodyAr: "دمج واجهات البرمجة والحركة والمنطق لبناء مساعد افتراضي كامل يعمل بـ ChatGPT." },
  ];

  const techSkills = [
    { id: "t1", title: "NLP & Machine Learning", titleAr: "معالجة اللغة والتعلّم الآلي", body: "Teach programs to understand human language and learn from data.", bodyAr: "تعليم البرامج فهم لغة البشر والتعلّم من البيانات.", icon: iconG5Syntax },
    { id: "t2", title: "ChatGPT Integration", titleAr: "تكامل ChatGPT", body: "Connect projects to real Large Language Models via APIs.", bodyAr: "ربط المشاريع بنماذج لغوية كبيرة حقيقية عبر واجهات البرمجة.", icon: iconG5Game },
    { id: "t3", title: "Lists & Custom Functions", titleAr: "القوائم والدوال المخصّصة", body: "Organize data structures and modularize code with parameters.", bodyAr: "تنظيم هياكل البيانات وتقسيم الشيفرة إلى وحدات مع معاملات.", icon: iconG5Logic },
    { id: "t4", title: "Text-to-Speech & Vision", titleAr: "تحويل النص إلى كلام والرؤية", body: "Program speech output and use the camera for body detection.", bodyAr: "برمجة إخراج الكلام واستخدام الكاميرا لاكتشاف الجسم.", icon: iconG5Debug },
  ];

  const softSkills = [
    { id: "s1", title: "Conversational Design", titleAr: "تصميم المحادثات", body: "Craft natural, friendly dialogue flows for chatbots and assistants.", bodyAr: "صياغة تدفّقات حوار طبيعية وودودة للروبوتات والمساعدين.", icon: iconG5Creative },
    { id: "s2", title: "Algorithmic Thinking", titleAr: "التفكير الخوارزمي", body: "Break complex problems into clear, step-by-step procedures.", bodyAr: "تفكيك المشكلات المعقّدة إلى خطوات واضحة متسلسلة.", icon: iconG5Resilience },
    { id: "s3", title: "Data Organization", titleAr: "تنظيم البيانات", body: "Structure information so programs can efficiently use it.", bodyAr: "هيكلة المعلومات لتستخدمها البرامج بكفاءة.", icon: iconG5Portfolio },
    { id: "s4", title: "AI Ethics", titleAr: "أخلاقيات الذكاء الاصطناعي", body: "Reflect on the responsible and respectful use of AI technology.", bodyAr: "التأمّل في الاستخدام المسؤول والمحترم لتقنيات الذكاء الاصطناعي.", icon: iconG5Pitch },
  ];

  const MODULES_M2 = [
    { id: "g4m2-s1", badge: "Section 01 · Advanced Logic & NLP", badgeAr: "القسم 01 · المنطق المتقدّم ومعالجة اللغة", title: "Advanced Logic & NLP", titleAr: "المنطق المتقدّم ومعالجة اللغة الطبيعية", body: "Level up your code! Master Lists to store data and Functions to simplify scripts, then dive into the magic of Natural Language Processing (NLP).", bodyAr: "ارتقِ بشيفرتك! أتقن القوائم لتخزين البيانات والدوال لتبسيط السكربتات، ثم اغمس في سحر معالجة اللغة الطبيعية.", skill: "Advanced Logic & NLP", lessons: [] },
    { id: "g4m2-s2", badge: "Section 02 · Machine Learning & Animation", badgeAr: "القسم 02 · التعلّم الآلي والحركة", title: "Machine Learning & Animation", titleAr: "التعلّم الآلي والحركة", body: "Train your own AI! Understand how Machine Learning works by training and testing models, then animate and clone sprites to bring your digital characters to life.", bodyAr: "درِّب ذكاءك الاصطناعي! افهم كيف يعمل التعلّم الآلي عبر تدريب النماذج واختبارها، ثم حرِّك واستنسخ الشخصيات لإحياء أبطالك الرقميين.", skill: "Machine Learning & Animation", lessons: [] },
    { id: "g4m2-s3", badge: "Section 03 · ChatGPT & Vision Magic", badgeAr: "القسم 03 · ChatGPT وسحر الرؤية", title: "ChatGPT & Vision Magic", titleAr: "ChatGPT وسحر الرؤية", body: "Make it smart! Program your camera to detect human movement, add Text-to-Speech translation, and connect your project to ChatGPT to answer real questions.", bodyAr: "اجعله ذكيًا! برمج الكاميرا لاكتشاف حركة الإنسان، أضِف الترجمة بتحويل النص إلى كلام، واربط مشروعك بـ ChatGPT ليجيب عن أسئلة حقيقية.", skill: "ChatGPT & Vision Magic", lessons: [] },
  ];

  const capstones = [
    { id: "c1", title: "GPT Assistant Chatbot", titleAr: "روبوت محادثة GPT Assistant", body: "Students engineer a fully functional conversational AI! Using PictoBlox, they build a 'ChatQuest' interface where users can ask questions and receive intelligent, real-time answers powered by ChatGPT.", bodyAr: "يُصمّم الطلاب ذكاءً اصطناعيًا حواريًا متكاملًا! باستخدام PictoBlox يبنون واجهة ChatQuest تتيح للمستخدمين طرح الأسئلة وتلقّي إجابات ذكية فورية مدعومة بـ ChatGPT.", image: chatquestImg, alt: "GPT Assistant ChatQuest interface", fit: "contain" as const },
    { id: "c2", title: "Pitch & Present", titleAr: "التقديم والعرض", body: "Step into the spotlight. Students prepare a professional presentation to demonstrate their GPT Assistant, explaining the underlying machine learning logic to their parents.", bodyAr: "قِف تحت الأضواء. يجهّز الطلاب عرضًا احترافيًا لاستعراض مساعد GPT الخاص بهم وشرح منطق التعلّم الآلي خلفه أمام أهاليهم.", image: pitchM2Img, alt: "Student presenting their AI chatbot project on stage to an audience of parents", fit: "cover" as const },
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
              <span className="block text-foreground">{t("Build your Chatbot", "ابنِ روبوت المحادثة")}</span>
              <span className="block text-primary">{t("Using Pictoblox", "باستخدام PictoBlox")}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {t(
                "Dive deep into the world of Artificial Intelligence! Students will explore Natural Language Processing (NLP), Machine Learning, and ChatGPT integration. They will master advanced coding concepts like lists and functions to build a fully interactive, voice-enabled AI Chatbot.",
                "غُص في عالم الذكاء الاصطناعي! سيستكشف الطلاب معالجة اللغة الطبيعية والتعلّم الآلي وتكامل ChatGPT، ويتقنون مفاهيم برمجية متقدّمة كالقوائم والدوال لبناء روبوت محادثة تفاعلي بالكامل يعمل بالصوت.",
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
              <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
              <span>{t("3 sections · 12 lessons · Conversational AI", "3 أقسام · 12 درسًا · الذكاء الاصطناعي الحواري")}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative inline-block w-full max-w-xs sm:max-w-sm mx-auto">
              <img
                src={chatquestImg}
                alt="ChatQuest GPT Assistant interface"
                className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                <div className="font-mono-eyebrow opacity-90 !text-accent-foreground">{t("Final Project", "المشروع النهائي")}</div>
                <div className="font-semibold text-lg leading-tight">{t("GPT Assistant", "مساعد GPT")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section className="bg-primary-soft/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
              <span className="block">{t("The Conversational AI", "المنظومة التقنية")}</span>
              <span className="block text-primary">{t("Tech Stack.", "للذكاء الحواري.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "From visual block coding in PictoBlox to ChatGPT's language model and real-time computer vision — the same building blocks behind today's smartest assistants.",
                "من البرمجة بالمكعّبات في PictoBlox إلى نموذج ChatGPT اللغوي والرؤية الحاسوبية الفورية — الأسس ذاتها التي تعمل بها أذكى المساعدين اليوم.",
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
              <span className="block text-primary">{t("to AI Conversation Designer.", "إلى مصمّم محادثات ذكية.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Four real-world capabilities, Natural Language Processing, Machine Learning logic, prompt engineering, and intelligent automation, that turn ideas into talking, thinking projects.",
                "أربع قدرات واقعية — معالجة اللغة الطبيعية، منطق التعلّم الآلي، هندسة الأوامر، والأتمتة الذكية — تحوّل الأفكار إلى مشاريع تتحدّث وتفكّر.",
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
              <span className="block">{t("One Smart Chatbot.", "روبوت محادثة ذكي واحد.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t(
                "A guided journey from advanced logic and Natural Language Processing into Machine Learning, ending with a fully functional ChatGPT-powered virtual assistant.",
                "رحلة موجّهة من المنطق المتقدّم ومعالجة اللغة الطبيعية إلى التعلّم الآلي، تنتهي بمساعد افتراضي كامل يعمل بـ ChatGPT.",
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
              <span className="block">{t("More than just chatbots.", "أكثر من مجرّد روبوتات محادثة.")}</span>
              <span className="block text-primary">{t("A toolkit for the AI era.", "حقيبة أدوات لعصر الذكاء الاصطناعي.")}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "Every graduate leaves fluent in Natural Language Processing, Machine Learning workflows, and ChatGPT integration, plus the conversational design and ethical thinking to build AI people actually want to talk to.",
                "كل خرّيج يتقن معالجة اللغة الطبيعية وأساليب التعلّم الآلي وتكامل ChatGPT، إلى جانب تصميم المحادثات والتفكير الأخلاقي لبناء ذكاء يريد الناس التحدّث معه.",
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
              <span className="block text-primary">{t("GPT Assistant.", "مساعد GPT.")}</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t(
                "By the end of this module, every student engineers their own ChatGPT-powered virtual assistant in PictoBlox, then steps onto the stage to explain the Machine Learning logic behind it.",
                "بنهاية هذه الوحدة، يبني كل طالب مساعده الافتراضي المدعوم بـ ChatGPT داخل PictoBlox، ثم يعتلي المسرح ليشرح منطق التعلّم الآلي وراءه.",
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
