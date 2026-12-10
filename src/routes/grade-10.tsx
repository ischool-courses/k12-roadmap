import { SiteHeader } from "@/components/SiteHeader";
import { GradePageTitle } from "@/components/GradePageTitle";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { exportElementToPdf } from "@/lib/exportPdf";
import { PdfExportOverlay } from "@/components/PdfExportOverlay";
import { VerticalRoadmap } from "@/components/VerticalRoadmap";
import g10Module01 from "@/assets/g10-module-01.png";
import g10Module02 from "@/assets/g10-module-02.png";
import g10Module03 from "@/assets/g10-module-03.png";
import g10M2Module01 from "@/assets/g10-m2-module-01.webp";
import g10M2Module02 from "@/assets/g10-m2-module-02.webp";
import g10M2Module03 from "@/assets/g10-m2-module-03.webp";
import { Download } from "lucide-react";
import heroImg from "@/assets/g10-hero-new.webp";
import ischoolLogo from "@/assets/ischool-logo.webp";
import fitmeAppImg from "@/assets/g10-capstone-v2.webp";
import fitmeAppStaticImg from "@/assets/g4-capstone-1-static.webp";
import pitchStageImg from "@/assets/g10-capstone-pitch.jpg";
import linkedinProfileImg from "@/assets/g10-m2-capstone-linkedin.jpg";
import marioPreviewImg from "@/assets/g10-sneak.webp";
import marioPreviewStaticImg from "@/assets/g4-sneak-static.webp";
import logoPython from "@/assets/g10-tool-2.png";
import iconLesson from "@/assets/icons/lesson.svg";
import logoMblock from "@/assets/g10-tool-1.png";
import logoSplunk from "@/assets/g10-tool-1-v2.png";
import logoLinkedin from "@/assets/g10-tool-linkedin.png";
import logoLinkedinM2 from "@/assets/g10-m2-tool-linkedin.png";
import gifThreatTracker from "@/assets/g10-m2-threat-tracker.webp";
import heroThreatTrackerImg from "@/assets/g10-m2-threat-tracker-hero.webp";
import toolNetworkImg from "@/assets/g10-m2-tool-wireshark.png";
import toolSplunkImg from "@/assets/g10-m2-tool-splunk-logo.png";
import { ModuleTag } from "@/components/ModuleTag";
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

export const Route = createFileRoute("/grade-10")({
  head: () => ({
    meta: [
      { title: "Grade 10 — Cyber Warriors · iSchool Roadmap" },
      {
        name: "description",
        content:
          "Grade 10 Cyber Warriors journey: learn ethical hacking, Linux, web security, and SIEM analytics in authorized virtual sandboxes.",
      },
      { property: "og:title", content: "Grade 10 — Cyber Warriors" },
      {
        property: "og:description",
        content:
          "Hands-on ethical hacking: Linux, Burp Suite, and Splunk inside secure virtual sandboxes.",
      },
    ],
  }),
  component: Grade10Page,
});

const TECH_SKILLS = [
  {
    id: "webpentest",
    icon: <img src={iconG5Syntax} alt="" className="w-8 h-8" />,
    title: "Web Penetration Testing",
    titleAr: "اختبار اختراق الويب",
    body: "Probe web applications for vulnerabilities and validate defenses inside authorized sandboxes.",
    bodyAr: "افحص تطبيقات الويب بحثاً عن الثغرات وتحقّق من الدفاعات داخل بيئات اختبار مرخّصة.",
  },
  {
    id: "linux",
    icon: <img src={iconG5Game} alt="" className="w-8 h-8" />,
    title: "Linux & Virtualization",
    titleAr: "لينكس والمحاكاة الافتراضية",
    body: "Operate virtual machines and master the Linux terminal to run secure technical workflows.",
    bodyAr: "شغّل الأجهزة الافتراضية وأتقن طرفية {{Linux}} لتنفيذ سير عمل تقني آمن.",
  },
  {
    id: "siem",
    icon: <img src={iconG5Logic} alt="" className="w-8 h-8" />,
    title: "Log Auditing & SIEM (Splunk)",
    titleAr: "تدقيق السجلّات و{{SIEM}} ({{Splunk}})",
    body: "Parse live event logs in Splunk to trace anomalies and surface real-world threats.",
    bodyAr: "حلّل سجلّات الأحداث الحيّة في {{Splunk}} لتعقّب الشذوذ وكشف التهديدات الواقعية.",
  },
  {
    id: "socialeng",
    icon: <img src={iconG5Debug} alt="" className="w-8 h-8" />,
    title: "Social Engineering Defense",
    titleAr: "الدفاع ضدّ الهندسة الاجتماعية",
    body: "Recognize phishing vectors and human-targeted attacks before they breach the perimeter.",
    bodyAr: "تعرّف على نواقل التصيّد والهجمات الموجّهة للبشر قبل اختراقها للمحيط الأمني.",
  },
];

const SOFT_SKILLS_LIST = [
  {
    id: "compliance",
    icon: <img src={iconG5Creative} alt="" className="w-8 h-8" />,
    title: "Compliance Execution",
    titleAr: "تنفيذ الامتثال",
    body: "Operate strictly within ethical and legal boundaries of authorized security testing.",
    bodyAr: "اعمل بدقّة ضمن الحدود الأخلاقية والقانونية لاختبارات الأمان المرخّصة.",
  },
  {
    id: "analytical",
    icon: <img src={iconG5Resilience} alt="" className="w-8 h-8" />,
    title: "Analytical Diagnostics",
    titleAr: "التشخيص التحليلي",
    body: "Investigate evidence methodically to isolate root causes inside complex systems.",
    bodyAr: "حقّق في الأدلّة منهجيّاً لعزل الأسباب الجذرية داخل الأنظمة المعقّدة.",
  },
  {
    id: "reporting",
    icon: <img src={iconG5Portfolio} alt="" className="w-8 h-8" />,
    title: "Vulnerability Reporting",
    titleAr: "إعداد تقارير الثغرات",
    body: "Document findings clearly so engineering teams can reproduce and remediate every issue.",
    bodyAr: "وثّق النتائج بوضوح ليتمكّن فرق الهندسة من إعادة إنتاج كلّ مشكلة ومعالجتها.",
  },
  {
    id: "profile",
    icon: <img src={iconG5Pitch} alt="" className="w-8 h-8" />,
    title: "Profile Engineering",
    titleAr: "هندسة الملفّ المهني",
    body: "Build a credible security engineering footprint on LinkedIn and public portfolios.",
    bodyAr: "ابنِ بصمة هندسة أمنية موثوقة على {{LinkedIn}} والملفّات العامّة.",
  },
];

const MODULES = [
  {
    id: "g10m1",
    badge: "Module 01 · Virtualization & Linux Command Line",
    badgeAr: "الوحدة 01 · المحاكاة الافتراضية وسطر أوامر لينكس",
    title: "Virtualization & Linux Command Line",
    titleAr: "المحاكاة الافتراضية وسطر أوامر لينكس",
    body: "Explore cybersecurity ethics and hacker lifecycles. Build secure sandboxes with hypervisors and master the Linux terminal to solve gamified command-line challenges.",
    bodyAr: "استكشف أخلاقيات الأمن السيبراني ودورات حياة المخترقين. ابنِ بيئات اختبار آمنة باستخدام {{hypervisors}} وأتقن طرفية {{Linux}} لحلّ تحدّيات سطر الأوامر التفاعلية.",
    skill: "Secure Sandboxing",
    lessons: [],
  },
  {
    id: "g10m2",
    badge: "Module 02 · Social Engineering & Web Vulnerabilities",
    badgeAr: "الوحدة 02 · الهندسة الاجتماعية وثغرات الويب",
    title: "Social Engineering & Web Vulnerabilities",
    titleAr: "الهندسة الاجتماعية وثغرات الويب",
    body: "Dissect psychological phishing vectors before diving deep into web app architecture to analyze OWASP Top 10 security gaps, IDOR bugs, and path traversals.",
    bodyAr: "شرّح نواقل التصيّد النفسية قبل الغوص عميقاً في معمارية تطبيقات الويب لتحليل ثغرات {{OWASP Top 10}} وأخطاء {{IDOR}} واجتياز المسارات.",
    skill: "Web App Analysis",
    lessons: [],
  },
  {
    id: "g10m3",
    badge: "Module 03 · Advanced Traffic Interception & Bug Bounties",
    badgeAr: "الوحدة 03 · اعتراض حركة المرور المتقدّم ومكافآت الأخطاء",
    title: "Advanced Traffic Interception & Bug Bounties",
    titleAr: "اعتراض حركة المرور المتقدّم ومكافآت الأخطاء",
    body: "Capture and modify live web requests with proxy tools, execute brute-force parameters, manipulate session cookies, and analyze modern bug bounty tracking methodologies.",
    bodyAr: "التقط وعدّل طلبات الويب الحيّة بأدوات البروكسي، ونفّذ هجمات القوّة الغاشمة، وتلاعب بكوكيز الجلسات، وحلّل منهجيات تتبّع مكافآت الأخطاء الحديثة.",
    skill: "Bug Bounty Hunting",
    lessons: [],
  },
];

function Grade10Page() {
  return (
    <LanguageProvider>
      <EditableProvider>
        <Grade10PageInner />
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

function Grade10PageInner() {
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
        "grade-10-cyber-warriors-curriculum.pdf",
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
        <GradePageTitle grade={10} />

        {/* ============================== MODULE 1 ============================== */}
        <section id="module-1">

        {/* HERO */}
        <section data-pdf-section="hero" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
            <div className="text-center lg:text-start pt-3 lg:pt-0">
              <div className="flex justify-center lg:justify-start mb-2">
                <ModuleTag number={1} name="Cyber Strike" nameAr="الضربة السيبرانية" lang={lang} />
              </div>
              <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                <EditableText id="g10-hero-title-1" as="span" defaultValue={"Learn Ethical Hacking"} valueAr={"تعلّم الاختراق الأخلاقي"} className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl whitespace-nowrap" />
                <EditableText id="g10-hero-title-2" as="span" defaultValue="Through Hands-On Practice" valueAr="عبر التطبيق العملي" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
              </h1>
              <EditableText
                id="g10-hero-body"
                as="p"
                defaultValue="Turn curiosity into cutting-edge technical defense. Operating entirely within secure, authorized virtual sandboxes, students learn to think like digital attackers to build ironclad enterprise perimeters, master Linux, and secure vulnerable web apps."
                valueAr="حوّل الفضول إلى دفاع تقني متطوّر. يعمل الطلاب بالكامل داخل بيئات افتراضية آمنة ومرخّصة، فيتعلّمون التفكير كمهاجمين رقميين لبناء محيط مؤسّسي محصّن، وإتقان {{Linux}}، وتأمين تطبيقات الويب الهشّة."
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
                    id="g10-cta-curriculum-big"
                    defaultValue="Download Detailed Curriculum (PDF)"
                    valueAr="تحميل المنهج التفصيلي ({{PDF}})"
                  />
                  {exporting && <span className="text-xs opacity-80">· {lang === "ar" ? "جاري الإنشاء…" : "generating…"}</span>}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                <span className="flex flex-nowrap items-center gap-0">
                  <EditableText id="g10-hero-stat-1" as="span" defaultValue="3 modules · 12 lessons" valueAr="3 وحدات · 12 درساً" />
                  <span aria-hidden>&nbsp;·&nbsp;</span>
                  <EditableText id="g10-hero-stat-2" as="span" defaultValue="Hands-On Security Labs" valueAr="مختبرات أمان تطبيقية" />
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative inline-block w-full max-w-sm sm:max-w-md mx-auto">
                <EditableImage
                  id="g10-hero-image"
                  defaultSrc={heroImg}
                  alt="Grade 10 Cyber Warriors hero"
                  width={1280}
                  height={960}
                  className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                  <EditableText
                    id="g10-hero-badge-eyebrow"
                    as="div"
                    defaultValue="Final Project"
                    valueAr="المشروع النهائي"
                    className="font-mono-eyebrow opacity-90 !text-accent-foreground"
                  />
                  <EditableText
                    id="g10-hero-badge-title"
                    as="div"
                    defaultValue="Vulnerability Exploitation Assessment"
                    valueAr="تقييم استغلال الثغرات"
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
                <EditableText id="g10-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                <EditableText id="g10-outcomes-title-2" as="span" defaultValue="One Cyber-ready defender." valueAr="مدافع سيبراني جاهز." className="block" />
              </h2>
              <EditableText
                id="g10-outcomes-body"
                as="p"
                defaultValue="Real, transferable skills that bridge offensive thinking and enterprise defense."
                valueAr="مهارات حقيقية وقابلة للنقل تجسر التفكير الهجومي والدفاع المؤسّسي."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
              {[
                {
                  icon: iconCodeXml,
                  id: "g10-outcome-1",
                  title: "Cybersecurity Fundamentals",
                  titleAr: "أساسيات الأمن السيبراني",
                  body: "Learn security lifecycles, Red/Blue team dynamics, careers, and strict compliance ethics.",
                  bodyAr: "تعلّم دورات حياة الأمن، وديناميكيات الفرق الحمراء والزرقاء، والمسارات المهنية، وأخلاقيات الامتثال الصارمة.",
                },
                {
                  icon: iconBrick,
                  id: "g10-outcome-2",
                  title: "Linux OS & CLI Mastery",
                  titleAr: "إتقان نظام لينكس وسطر الأوامر",
                  body: "Gain absolute fluency inside virtual infrastructure systems and terminal command lines.",
                  bodyAr: "اكتسب طلاقة مطلقة داخل أنظمة البنية التحتية الافتراضية وسطور أوامر الطرفية.",
                },
                {
                  icon: iconDatabase,
                  id: "g10-outcome-3",
                  title: "Identify Web Exploits",
                  titleAr: "تحديد ثغرات الويب",
                  body: "Isolate critical web architecture flaws, including injection vulnerabilities and path traversals.",
                  bodyAr: "اعزل العيوب الحرجة في معمارية الويب، بما فيها ثغرات الحقن واجتياز المسارات.",
                },
                {
                  icon: iconController,
                  id: "g10-outcome-4",
                  title: "Threat Tracking Operations",
                  titleAr: "عمليات تعقّب التهديدات",
                  body: "Learn network packet analysis, security perimeter engineering, and centralized SIEM log tracking.",
                  bodyAr: "تعلّم تحليل حزم الشبكة، وهندسة المحيط الأمني، وتتبّع سجلّات {{SIEM}} المركزية.",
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
                  id="g10-tools-title"
                  as="span"
                  defaultValue="Enterprise Security Tech Stack"
                  valueAr="منظومة تقنيات الأمن المؤسّسي"
                  className="block"
                />
              </h2>
              <EditableText
                id="g10-tools-body"
                as="p"
                defaultValue="Learn ethical hacking with industry-leading defensive and offensive tools."
                valueAr="تعلّم الاختراق الأخلاقي بأدوات هجومية ودفاعية رائدة في الصناعة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
              {[
                {
                  id: "linux",
                  logo: logoMblock,
                  alt: "Linux logo",
                  tint: "bg-primary-soft",
                  title: "Linux & Virtual Environments",
                  titleAr: "{{Linux}} والبيئات الافتراضية",
                  body: "A hands-on environment where students manage sandboxed operating systems and harness the power of the terminal CLI to execute secure workflows.",
                  bodyAr: "بيئة تطبيقية يدير فيها الطلاب أنظمة تشغيل معزولة ويسخّرون قوّة طرفية {{CLI}} لتنفيذ سير عمل آمن.",
                },
                {
                  id: "burp",
                  logo: logoPython,
                  alt: "Burp Suite logo",
                  tint: "bg-[#FCF9E5]",
                  title: "Burp Suite Proxy",
                  titleAr: "بروكسي {{Burp Suite}}",
                  body: "The leading web security testing tool used to intercept HTTP traffic, modify live web requests, manipulate sessions, and trace backend application bugs.",
                  bodyAr: "أداة اختبار أمان الويب الرائدة المستخدمة لاعتراض حركة {{HTTP}} وتعديل طلبات الويب الحيّة والتلاعب بالجلسات وتعقّب أخطاء التطبيقات في الخلفية.",
                },
                {
                  id: "splunk",
                  logo: logoSplunk,
                  alt: "Splunk logo",
                  tint: "bg-primary-soft",
                  title: "Splunk SIEM & SecOps Tools",
                  titleAr: "{{Splunk SIEM}} وأدوات {{SecOps}}",
                  body: "An enterprise-grade Security Information and Event Management platform used to parse live event logs and track network data anomalies.",
                  bodyAr: "منصّة مؤسّسية لإدارة معلومات وأحداث الأمن تُستخدم لتحليل سجلّات الأحداث الحيّة وتتبّع شذوذ بيانات الشبكة.",
                },
                {
                  id: "linkedin",
                  logo: logoLinkedin,
                  alt: "LinkedIn professional portfolio",
                  tint: "bg-[#E8F1FB]",
                  title: "LinkedIn Professional Portfolio",
                  titleAr: "ملف {{LinkedIn}} المهني",
                  body: "Students craft a professional LinkedIn presence, publish their cybersecurity projects and certifications, and start building an industry network that opens doors to internships and real-world opportunities.",
                  bodyAr: "يبني الطلاب حضوراً مهنياً على {{LinkedIn}}، وينشرون مشاريعهم وشهاداتهم في الأمن السيبراني، ويبدؤون ببناء شبكة علاقات صناعية تفتح أبواب التدريب والفرص الحقيقية.",
                },
              ].map((t) => (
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
                      className={t.id === "linkedin" ? "max-h-[55%] max-w-[50%] object-scale-down" : "max-h-[72%] max-w-[63%] object-scale-down"}
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <EditableText
                      id={`g10-tool-${t.id}-title`}
                      as="h3"
                      defaultValue={t.title}
                      valueAr={t.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground"
                    />
                    <EditableText
                      id={`g10-tool-${t.id}-body`}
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
                <EditableText id="g10-path-title-1" as="span" defaultValue="Three modules." valueAr="ثلاث وحدات." className="block" />
                <EditableText id="g10-path-title-2" as="span" defaultValue="A real-world security assessment at the end." valueAr="تقييم أمني واقعي في النهاية." className="block" />
              </h2>
              <EditableText
                id="g10-path-body"
                as="p"
                defaultValue="From the Linux terminal to live bug bounty methodologies inside authorized sandboxes."
                valueAr="من طرفية {{Linux}} إلى منهجيات مكافآت الأخطاء الحيّة داخل بيئات مرخّصة."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <VerticalRoadmap modules={MODULES} images={[g10Module01, g10Module02, g10Module03]} hideSubtitle />
          </div>
        </section>

        {/* SKILLS GAINED */}
        <section data-pdf-section="skills" style={{ backgroundColor: "#F7FAFF" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
            <div className="text-center mb-12 sm:mb-16">
              <EditableText
                id="g10-skills-title"
                as="h2"
                defaultValue="More than just hacking."
                valueAr="أكثر من مجرّد اختراق."
                className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5"
              />
              <EditableText
                id="g10-skills-body"
                as="p"
                defaultValue="Every graduate leaves with applied security skills, ethical discipline, and the professional habits to operate inside enterprise defense teams."
                valueAr="كلّ خرّيج يغادر بمهارات أمنية تطبيقية وانضباط أخلاقي وعادات احترافية تؤهّله للعمل ضمن فرق الدفاع المؤسّسي."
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
                      id={`g10-skill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g10-skill-${s.id}-body`}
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
                      id={`g10-softskill-${s.id}-title`}
                      as="h3"
                      defaultValue={s.title}
                      valueAr={s.titleAr}
                      className="text-lg font-semibold mb-2"
                    />
                    <EditableText
                      id={`g10-softskill-${s.id}-body`}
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
                <EditableText id="g10-capstone-title-1" as="span" defaultValue="The Graduation Project" valueAr="مشروع التخرّج" className="block" />
                <EditableText id="g10-capstone-title-2" as="span" defaultValue="Live Security Assessment." valueAr="تقييم أمني حيّ." className="block text-primary" />
              </h2>
              <EditableText
                id="g10-capstone-body"
                as="p"
                defaultValue="By the end of this course, every student combines offensive technique and defensive reporting to evaluate a real, vulnerable web application."
                valueAr="بنهاية الكورس، يدمج كلّ طالب التقنيات الهجومية والتقارير الدفاعية لتقييم تطبيق ويب حقيقي قابل للاختراق."
                className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              />
            </div>

            {(() => {
              const items = [
                {
                  id: "p1",
                  title: "Vulnerability Exploitation Assessment",
                  titleAr: "تقييم استغلال الثغرات",
                  intro: "Put your defensive skills to the test. Students run an authorized security evaluation on a vulnerable web application, isolating critical bugs and tracing data failures using real-world diagnostic tools.",
                  introAr: "ضع مهاراتك الدفاعية على المحكّ. ينفّذ الطلاب تقييماً أمنيّاً مرخّصاً على تطبيق ويب قابل للاختراق، فيعزلون الأخطاء الحرجة ويتعقّبون إخفاقات البيانات بأدوات تشخيص واقعية.",
                  bullets: [
                    "Authorized Sandbox: Run controlled attacks inside a legally scoped environment.",
                    "Critical Bug Isolation: Identify and document high-severity vulnerabilities.",
                    "Diagnostic Tooling: Trace data failures using industry-standard proxies and scanners.",
                  ],
                  bulletsAr: [
                    "بيئة اختبار مرخّصة: نفّذ هجمات مضبوطة داخل نطاق قانوني محدّد.",
                    "عزل الأخطاء الحرجة: تحديد وتوثيق الثغرات عالية الخطورة.",
                    "أدوات تشخيصية: تعقّب إخفاقات البيانات بأدوات بروكسي وفحص قياسية في الصناعة.",
                  ],
                  image: fitmeAppImg,
                  exportImage: fitmeAppStaticImg,
                  alt: "Live security assessment preview",
                },
                {
                  id: "p2",
                  title: "Career Optimization Pitch",
                  titleAr: "عرض تحسين المسار المهني",
                  intro: "Step into the workspace. Students build an engineering profile footprint on LinkedIn, compile formal vulnerability logs, and present their findings clearly to their peers and parents.",
                  introAr: "اخطُ إلى مساحة العمل. يبني الطلاب بصمة ملفّ هندسي على {{LinkedIn}}، ويجمعون سجلّات ثغرات رسمية، ويعرضون نتائجهم بوضوح أمام الأقران والأهل.",
                  bullets: [
                    "LinkedIn Engineering Footprint: Craft a credible cybersecurity profile.",
                    "Formal Vulnerability Logs: Compile professional bug reports for stakeholders.",
                  ],
                  bulletsAr: [
                    "بصمة هندسية على {{LinkedIn}}: صياغة ملفّ أمن سيبراني موثوق.",
                    "سجلّات ثغرات رسمية: جمع تقارير أخطاء احترافية لأصحاب القرار.",
                  ],
                  image: pitchStageImg,
                  exportImage: undefined as string | undefined,
                  alt: "Student presenting their cybersecurity findings",
                },
              ];
              return (
                <div className="space-y-12 sm:space-y-16">
                  {items.map((p, idx) => {
                    const imageFirst = idx % 2 === 1;
                    const TextBlock = (
                      <div>
                        <EditableText
                          id={`g10-capstone-${p.id}-title`}
                          as="h3"
                          defaultValue={p.title}
                          valueAr={p.titleAr}
                          className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4"
                        />
                        <EditableText
                          id={`g10-capstone-${p.id}-intro`}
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
                                id={`g10-capstone-${p.id}-b${i}`}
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
                            className="w-full h-full block object-contain"
                          />
                        ) : (
                          <EditableImage
                            id={`g10-capstone-${p.id}-image`}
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
                  id="g10-next-title-1"
                  as="span"
                  defaultValue="Level Up!"
                  valueAr="ارتقِ!"
                  className="block"
                />
                <EditableText
                  id="g10-next-title-2"
                  as="span"
                  defaultValue="Deeper Defense, Bigger Threats"
                  valueAr="دفاع أعمق، تهديدات أكبر"
                  className="block"
                />
              </h2>
              <EditableText
                id="g10-next-body"
                as="p"
                defaultValue="Where ethical hacking evolves into full-stack network defense and incident response."
                valueAr="حيث يتطوّر الاختراق الأخلاقي إلى دفاع شبكي شامل واستجابة للحوادث."
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  id: "n1",
                  step: "01",
                  title: "Network Dissection & Wireshark",
                  titleAr: "تشريح الشبكات و{{Wireshark}}",
                  body: "Capture and analyze live packet streams to expose unauthorized traffic.",
                  bodyAr: "التقط وحلّل تدفّق الحزم الحيّة لكشف حركة المرور غير المصرّح بها.",
                },
                {
                  id: "n2",
                  step: "02",
                  title: "Firewalls & Perimeter Controls",
                  titleAr: "الجدر النارية وضوابط المحيط",
                  body: "Engineer hardened perimeters and configure layered network defense rules.",
                  bodyAr: "صمّم محيطاً محصّناً واضبط قواعد دفاع شبكي متعدّد الطبقات.",
                },
                {
                  id: "n3",
                  step: "03",
                  title: "Threat Modeling (MITRE ATT&CK)",
                  titleAr: "نمذجة التهديدات ({{MITRE ATT&CK}})",
                  body: "Map adversary behavior against the global cyber kill-chain framework.",
                  bodyAr: "اربط سلوك الخصم بإطار سلسلة القتل السيبراني العالمي.",
                },
                {
                  id: "n4",
                  step: "04",
                  title: "Incident Response & Log Auditing",
                  titleAr: "الاستجابة للحوادث وتدقيق السجلّات",
                  body: "Triage live breaches and audit logs to contain and recover from attacks.",
                  bodyAr: "افرز الاختراقات الحيّة ودقّق السجلّات لاحتواء الهجمات والتعافي منها.",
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
                      id={`g10-next-${m.id}-title`}
                      as="h3"
                      defaultValue={m.title}
                      valueAr={m.titleAr}
                      className="text-lg sm:text-xl font-semibold tracking-tight mb-3 leading-snug text-foreground"
                    />
                    <EditableText
                      id={`g10-next-${m.id}-body`}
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
                    id="g10-sneak-title"
                    as="h3"
                    defaultValue="Threat Tracker: Web Defense with Splunk"
                    valueAr="متعقّب التهديدات: دفاع الويب باستخدام {{Splunk}}"
                    className="text-[22px] sm:text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.3] mb-4 text-primary"
                  />
                  <EditableText
                    id="g10-sneak-body"
                    as="p"
                    defaultValue="Take control of an enterprise threat room. Students step into the role of a SecOps Cyber Defender to monitor network perimeters, trace real-world breaches, and mitigate attacks using advanced analytics featuring:"
                    valueAr="تولَّ زمام غرفة تهديدات مؤسّسية. يتقمّص الطلاب دور مدافع سيبراني في SecOps لمراقبة محيط الشبكة وتعقّب الاختراقات الواقعية والتخفيف من الهجمات عبر تحليلات متقدّمة، تتضمّن:"
                    className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-5"
                  />
                  <ul className="space-y-3 text-sm sm:text-base">
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g10-sneak-bullet-1"
                        as="span"
                        defaultValue="Splunk SIEM Analytics: Aggregate and parse live system event logs to trace operational backdoors."
                        valueAr="تحليلات {{Splunk SIEM}}: تجميع وتحليل سجلّات أحداث النظام الحيّة لتعقّب الأبواب الخلفية التشغيلية."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g10-sneak-bullet-2"
                        as="span"
                        defaultValue="Wireshark Packet Capture: Dissect real-world network data streams to identify unauthorized data leaks."
                        valueAr="التقاط الحزم في {{Wireshark}}: تشريح تدفّقات بيانات الشبكة الواقعية لتحديد التسرّبات غير المصرّح بها."
                        className="text-muted-foreground"
                      />
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="mt-2 inline-block w-1 h-1 rounded-full bg-muted-foreground shrink-0" />
                      <EditableText
                        id="g10-sneak-bullet-3"
                        as="span"
                        defaultValue="MITRE ATT&CK Defense: Map real threat anomalies against professional, global cyber kill-chain standards."
                        valueAr="دفاع {{MITRE ATT&CK}}: ربط شذوذ التهديدات الحقيقية بمعايير سلسلة القتل السيبراني العالمية الاحترافية."
                        className="text-muted-foreground"
                      />
                    </li>
                  </ul>
                </div>

                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-primary-soft">
                  <EditableImage
                    id="g10-sneak-image"
                    defaultSrc={marioPreviewImg}
                    exportSrc={marioPreviewStaticImg}
                    alt="Splunk SIEM threat tracker preview"
                    className="!w-full !h-full block object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        </section>
        {/* ============================== END MODULE 1 ============================== */}

        {/* ============================== MODULE 2 ============================== */}
        <section
          id="module-2"
          className="scroll-mt-24 mt-24 pt-12 border-t-2 border-primary/20 shadow-[0_-12px_32px_-16px_rgba(15,76,129,0.18)]"
          style={{
            background:
              "linear-gradient(to bottom, #E2F8FF 0px, #E2F8FF 480px, var(--background) 900px)",
          }}
        >

          {/* HERO */}
          <section data-pdf-section="hero-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 md:pt-[72px] pb-16 sm:pb-20 md:pb-28">
              <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
                <div className="text-center lg:text-start pt-3 lg:pt-0">
                  <div className="flex justify-center lg:justify-start mb-2">
                    <ModuleTag number={2} name="Cyber Shield" nameAr="الدرع السيبراني" lang={lang} />
                  </div>
                  <h1 className="text-[33px] sm:text-[45px] md:text-[57px] lg:text-[69px] font-semibold leading-[1.3] tracking-tight mb-6">
                    <EditableText id="g10m2-hero-title-1" as="span" defaultValue="Train in Cyber Defense" valueAr="تدرّب على الدفاع السيبراني" className="block text-foreground text-[28px] sm:text-5xl lg:text-6xl" />
                    <EditableText id="g10m2-hero-title-2" as="span" defaultValue="Through Hands-On Labs" valueAr="عبر مختبرات تطبيقية" className="block text-primary text-[22px] sm:text-[45px] my-[4px] sm:my-[15px]" />
                  </h1>
                  <EditableText
                    id="g10m2-hero-body"
                    as="p"
                    defaultValue="Take on the role of a Cyber Defender! Uncover how networks operate, analyze traffic, and set up critical defenses like firewalls and Intrusion Detection Systems. Work hands-on with real-world SIEM tools to detect, investigate, and respond to cyber threats just like professional security experts."
                    valueAr="تقمّص دور المدافع السيبراني! اكتشف كيف تعمل الشبكات، وحلّل حركة المرور، وأنشئ دفاعات حاسمة مثل الجدر النارية وأنظمة كشف التسلّل. اعمل تطبيقياً بأدوات {{SIEM}} الواقعية لاكتشاف التهديدات السيبرانية والتحقيق فيها والاستجابة لها تماماً كخبراء الأمن المحترفين."
                    className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
                  />
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground">
                    <img src={iconLesson} alt="" className="w-4 h-4 shrink-0" />
                    <span className="flex flex-nowrap items-center gap-0">
                      <EditableText id="g10m2-hero-stat-1" as="span" defaultValue="3 sections · 12 lessons" valueAr="3 أقسام · 12 درساً" />
                      <span aria-hidden>&nbsp;·&nbsp;</span>
                      <EditableText id="g10m2-hero-stat-2" as="span" defaultValue="Defensive Cybersecurity" valueAr="الأمن السيبراني الدفاعي" />
                    </span>
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                  <div className="relative inline-block w-full max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto">
                    <EditableImage
                      id="g10m2-hero-image"
                      defaultSrc={heroThreatTrackerImg}
                      alt="Threat Tracker Web Defense with Splunk"
                      width={1400}
                      height={900}
                      className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl"
                    />
                    <div className="absolute -bottom-4 -right-2 md:-right-4 bg-accent text-accent-foreground rounded-2xl px-5 py-3 shadow-pop -rotate-3">
                      <EditableText
                        id="g10m2-hero-floating-tag"
                        as="div"
                        defaultValue="Threat Tracker"
                        valueAr="متعقّب التهديدات"
                        className="font-semibold text-lg leading-tight"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TOOLS & TECHNOLOGIES */}
          <section data-pdf-section="tools-m2" className="bg-primary-soft/30 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5 text-foreground">
                  <EditableText id="g10m2-tools-title" as="span" defaultValue="The Tech Stack." valueAr="منظومة التقنيات." className="block" />
                </h2>
                <EditableText id="g10m2-tools-body" as="p" defaultValue="Professional defense frameworks and analysis software used by security operations centers." valueAr="أُطر دفاعية احترافية وبرمجيات تحليل تستخدمها مراكز عمليات الأمن." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto justify-items-center">
                {[
                  {
                    id: "network",
                    image: toolNetworkImg,
                    tint: "bg-[#E3F2FD]",
                    title: "Wireshark",
                    titleAr: "{{Wireshark}}",
                    body: "Capture and dissect live network traffic with the industry-standard packet analyzer to understand the TCP/IP model in action.",
                    bodyAr: "التقط حركة الشبكة الحيّة وحلّلها باستخدام محلّل الحزم القياسي في الصناعة لفهم نموذج {{TCP/IP}} عمليّاً.",
                  },
                  {
                    id: "splunk",
                    image: toolSplunkImg,
                    tint: "bg-[#E8F5E9]",
                    title: "Splunk & SIEM",
                    titleAr: "{{Splunk}} و{{SIEM}}",
                    body: "Master Security Information and Event Management with Splunk: index logs, build SPL correlation alerts, and create AI-assisted dashboards.",
                    bodyAr: "أتقن إدارة معلومات وأحداث الأمن مع {{Splunk}}: فهرسة السجلّات، وبناء تنبيهات ارتباط {{SPL}}، وإنشاء لوحات معلومات بمساعدة الذكاء الاصطناعي.",
                  },
                  {
                    id: "linkedin",
                    image: logoLinkedinM2,
                    tint: "bg-[#E3F0FF]",
                    title: "LinkedIn",
                    titleAr: "{{LinkedIn}}",
                    body: "Build a professional LinkedIn profile to showcase your cybersecurity projects, certifications, and skills to recruiters and the security community.",
                    bodyAr: "أنشئ ملفّاً احترافياً على {{LinkedIn}} لعرض مشاريعك في الأمن السيبراني وشهاداتك ومهاراتك أمام جهات التوظيف ومجتمع الأمن.",
                  },
                ].map((t) => (
                  <div key={t.id} className="group w-full max-w-md rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 flex flex-col">
                    <div className={`rounded-2xl ${t.tint} h-44 sm:h-52 mb-6 flex items-center justify-center overflow-hidden`}>
                      <img src={t.image} alt="" loading="lazy" className={t.id === "linkedin" ? "max-h-[50%] max-w-[55%] object-contain" : t.id === "network" ? "max-h-[95%] max-w-[95%] object-contain" : "max-h-[80%] max-w-[80%] object-contain"} />
                    </div>
                    <div className="px-2 pb-2 text-center">
                      <EditableText id={`g10m2-tool-${t.id}-title`} as="h3" defaultValue={t.title} valueAr={t.titleAr} className="text-lg sm:text-xl font-semibold tracking-tight mb-2 text-foreground" />
                      <EditableText id={`g10m2-tool-${t.id}-body`} as="p" defaultValue={t.body} valueAr={t.bodyAr} className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* LEARNING OUTCOMES */}
          <section data-pdf-section="outcomes-m2" style={{ backgroundColor: "#E6F3FA" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5 text-foreground">
                  <EditableText id="g10m2-outcomes-title-1" as="span" defaultValue="Four Learning Outcomes." valueAr="أربع نتائج تعلّم." className="block" />
                  <EditableText id="g10m2-outcomes-title-2" as="span" defaultValue="One Cyber Defender." valueAr="مدافع سيبراني واحد." className="block" />
                </h2>
                <EditableText id="g10m2-outcomes-body" as="p" defaultValue="Real, transferable skills bridging network architecture and incident response." valueAr="مهارات حقيقية وقابلة للنقل تجسر بين معمارية الشبكات والاستجابة للحوادث." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
                {[
                  { icon: iconCodeXml, id: "g10m2-outcome-1", title: "Master Network Architecture", titleAr: "إتقان معمارية الشبكات", body: "Understand routers, switches, DHCP, DNS, and NAT to map exactly how data moves across the internet.", bodyAr: "افهم الموجّهات والمبدّلات و{{DHCP}} و{{DNS}} و{{NAT}} لترسم كيف تنتقل البيانات عبر الإنترنت." },
                  { icon: iconBrick, id: "g10m2-outcome-2", title: "Implement Defense Systems", titleAr: "تطبيق أنظمة الدفاع", body: "Configure vital firewalls and deploy IDS/IPS to actively monitor and control network traffic.", bodyAr: "اضبط الجدر النارية الحيوية وانشر أنظمة {{IDS/IPS}} لمراقبة حركة الشبكة والتحكّم بها بفاعلية." },
                  { icon: iconDatabase, id: "g10m2-outcome-3", title: "Analyze Threat Intelligence", titleAr: "تحليل استخبارات التهديدات", body: "Apply the STRIDE threat modeling framework and utilize cryptography to secure sensitive data.", bodyAr: "طبّق إطار نمذجة التهديدات {{STRIDE}} واستخدم التشفير لحماية البيانات الحسّاسة." },
                  { icon: iconController, id: "g10m2-outcome-4", title: "Hunt Threats with Splunk", titleAr: "اصطياد التهديدات بـ{{Splunk}}", body: "Ingest event logs into Splunk, write advanced SPL queries, and build dashboards to detect network anomalies.", bodyAr: "استورد سجلّات الأحداث إلى {{Splunk}}، واكتب استعلامات {{SPL}} متقدّمة، وابنِ لوحات معلومات لكشف شذوذ الشبكة." },
                ].map(({ icon, id, title, titleAr, body, bodyAr }) => (
                  <div key={id} className="group rounded-3xl border border-border/60 bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
                    <div className="mb-5 inline-bg-primary-soft flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft">
                      <img src={icon} alt="" aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <EditableText id={`${id}-title`} as="h3" defaultValue={title} valueAr={titleAr} className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug text-foreground" />
                    <EditableText id={`${id}-body`} as="p" defaultValue={body} valueAr={bodyAr} className="text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ROADMAP */}
          <section data-pdf-section="roadmap-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16 md:mb-20">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.25] mb-5">
                  <EditableText id="g10m2-path-title-1" as="span" defaultValue="Your Step-by-Step Roadmap." valueAr="خارطة طريقك خطوة بخطوة." className="block" />
                </h2>
                <EditableText id="g10m2-path-body" as="p" defaultValue="From network fundamentals to enterprise-grade threat hunting." valueAr="من أساسيات الشبكات إلى اصطياد التهديدات بمستوى المؤسّسات." className="text-lg text-muted-foreground max-w-2xl mx-auto" />
              </div>

              <VerticalRoadmap
                modules={[
                  {
                    id: "g10m2s1",
                    badge: "Section 01 · Networks & Active Defense",
                    badgeAr: "القسم 01 · الشبكات والدفاع النشط",
                    title: "Networks & Active Defense",
                    titleAr: "الشبكات والدفاع النشط",
                    body: "Learn the foundation! Explore how networks communicate, capture live packets with Wireshark, and set up your first line of defense using firewalls and Snort IDS.",
                    bodyAr: "تعلّم الأساس! استكشف كيف تتواصل الشبكات، والتقط الحزم الحيّة بـ{{Wireshark}}، وأنشئ خطّ دفاعك الأول باستخدام الجدر النارية و{{Snort IDS}}.",
                    skill: "Network Defense",
                    lessons: [],
                  },
                  {
                    id: "g10m2s2",
                    badge: "Section 02 · Threats & Cryptography",
                    badgeAr: "القسم 02 · التهديدات والتشفير",
                    title: "Threats & Cryptography",
                    titleAr: "التهديدات والتشفير",
                    body: "Think like a defender. Model potential threats using the STRIDE framework, encrypt data using cryptography, and dive deep into Linux event logs to hunt for suspicious activity.",
                    bodyAr: "فكّر كمدافع. انمذج التهديدات المحتملة باستخدام إطار {{STRIDE}}، وشفّر البيانات بالتشفير، وغُص في سجلّات أحداث {{Linux}} لاصطياد النشاط المشبوه.",
                    skill: "Threat Modeling",
                    lessons: [],
                  },
                  {
                    id: "g10m2s3",
                    badge: "Section 03 · SIEM, Splunk & Career",
                    badgeAr: "القسم 03 · {{SIEM}} و{{Splunk}} والمسار المهني",
                    title: "SIEM, Splunk & Career",
                    titleAr: "{{SIEM}} و{{Splunk}} والمسار المهني",
                    body: "Centralize your security! Install Splunk, index live data, build advanced security dashboards, and present your new skills on a professional LinkedIn profile.",
                    bodyAr: "مركّز أمنك! ثبّت {{Splunk}}، وفهرس البيانات الحيّة، وابنِ لوحات معلومات أمنية متقدّمة، واعرض مهاراتك الجديدة على ملفّ {{LinkedIn}} احترافي.",
                    skill: "SIEM Operations",
                    lessons: [],
                  },
                ]}
                images={[g10M2Module01, g10M2Module02, g10M2Module03]}
                hideSubtitle
              />
            </div>
          </section>

          {/* SKILLS GAINED */}
          <section data-pdf-section="skills-m2" style={{ backgroundColor: "#F7FAFF" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <EditableText id="g10m2-skills-title" as="h2" defaultValue="Hard Code. Soft Skills." valueAr="تقنيات صلبة. مهارات ناعمة." className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight mb-5" />
                <EditableText id="g10m2-skills-body" as="p" defaultValue="Every graduate leaves with hands-on defensive engineering skills, threat-hunter instincts, and the soft skills to communicate findings and ship a SOC-ready portfolio with confidence." valueAr="يخرج كل خرّيج بمهارات هندسة دفاعية تطبيقية، وحدس مصطاد التهديدات، والمهارات الناعمة لتوصيل النتائج وتقديم ملفّ أعمال جاهز لمراكز عمليات الأمن بثقة." className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto" />
              </div>

              <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_repeat(4,1fr)] lg:gap-x-10 lg:gap-y-5">
                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات التقنية" : "Technical Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { id: "traffic", icon: iconG5Syntax, title: "Network Traffic Analysis", titleAr: "تحليل حركة الشبكة", body: "Capture and dissect live packet streams with Wireshark to spot anomalies and unauthorized flows.", bodyAr: "التقط وحلّل تدفّقات الحزم الحيّة بـ{{Wireshark}} لرصد الشذوذ والتدفّقات غير المصرّح بها." },
                    { id: "firewall", icon: iconG5Game, title: "Firewall Configuration", titleAr: "تهيئة الجدار الناري", body: "Build stateless and stateful firewall rule sets and deploy Snort IDS/IPS perimeters.", bodyAr: "ابنِ مجموعات قواعد جدار ناري عديمة الحالة وذات الحالة وانشر محيطات {{Snort IDS/IPS}}." },
                    { id: "spl", icon: iconG5Logic, title: "Splunk SPL", titleAr: "{{Splunk SPL}}", body: "Write advanced SPL queries to index logs, correlate events, and build live security dashboards.", bodyAr: "اكتب استعلامات {{SPL}} متقدّمة لفهرسة السجلّات وربط الأحداث وبناء لوحات أمنية حيّة." },
                    { id: "crypto", icon: iconG5Debug, title: "Cryptography & Encryption", titleAr: "التشفير والتعمية", body: "Apply symmetric and asymmetric cryptography to protect data in transit and at rest.", bodyAr: "طبّق التشفير المتماثل وغير المتماثل لحماية البيانات أثناء النقل والتخزين." },
                  ].map((s) => (
                    <div key={s.id} className="bg-primary-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <EditableText id={`g10m2-skill-${s.id}-title`} as="h3" defaultValue={s.title} valueAr={s.titleAr} className="text-lg font-semibold mb-2" />
                      <EditableText id={`g10m2-skill-${s.id}-body`} as="p" defaultValue={s.body} valueAr={s.bodyAr} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  ))}
                </div>

                <div className="lg:grid lg:grid-rows-subgrid lg:row-span-5 gap-5 space-y-5 lg:space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="text-foreground font-semibold">{lang === "ar" ? "المهارات الشخصية" : "Soft Skills"}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  {[
                    { id: "threat", icon: iconG5Creative, title: "Threat Modeling", titleAr: "نمذجة التهديدات", body: "Use the STRIDE framework to anticipate attack surfaces before adversaries find them.", bodyAr: "استخدم إطار {{STRIDE}} لاستباق أسطح الهجوم قبل أن يجدها الخصوم." },
                    { id: "incident", icon: iconG5Resilience, title: "Incident Response", titleAr: "الاستجابة للحوادث", body: "Triage live incidents calmly, follow defined runbooks, and contain breaches under pressure.", bodyAr: "افرز الحوادث الحيّة بهدوء، واتّبع كتيّبات إجراءات محدّدة، واحتوِ الاختراقات تحت الضغط." },
                    { id: "investigation", icon: iconG5Portfolio, title: "Log Investigation", titleAr: "التحقيق في السجلّات", body: "Methodically trace event-log evidence to reconstruct the timeline of suspicious activity.", bodyAr: "تعقّب أدلّة سجلّات الأحداث منهجياً لإعادة بناء التسلسل الزمني للنشاط المشبوه." },
                    { id: "networking", icon: iconG5Pitch, title: "Professional Networking (LinkedIn)", titleAr: "الشبكات المهنية ({{LinkedIn}})", body: "Showcase cybersecurity work on LinkedIn to build credibility with industry peers and recruiters.", bodyAr: "اعرض أعمال الأمن السيبراني على {{LinkedIn}} لبناء مصداقية مع الأقران والمسؤولين عن التوظيف." },
                  ].map((s) => (
                    <div key={s.id} className="bg-accent-soft rounded-3xl p-6 sm:p-7 h-full">
                      <div className="mb-4"><img src={s.icon} alt="" className="w-8 h-8" /></div>
                      <EditableText id={`g10m2-softskill-${s.id}-title`} as="h3" defaultValue={s.title} valueAr={s.titleAr} className="text-lg font-semibold mb-2" />
                      <EditableText id={`g10m2-softskill-${s.id}-body`} as="p" defaultValue={s.body} valueAr={s.bodyAr} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CAPSTONE FINALE */}
          <section data-pdf-section="capstone-m2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-[24px] sm:text-[30px] md:text-[42px] font-semibold tracking-tight leading-[1.3] mb-5">
                  <EditableText id="g10m2-capstone-title-1" as="span" defaultValue="The Final Project." valueAr="المشروع النهائي." className="block" />
                </h2>
                <EditableText id="g10m2-capstone-body" as="p" defaultValue="Showcasing defensive engineering with a real-world scenario." valueAr="إبراز الهندسة الدفاعية بسيناريو واقعي." className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed" />
              </div>

              {(() => {
                const items = [
                  {
                    id: "p1",
                    title: "Threat Tracker Web Defense",
                    titleAr: "دفاع الويب \"متعقّب التهديدات\"",
                    intro: "Students act as active defenders using Splunk. They ingest real security logs, write advanced search queries to detect suspicious patterns, and build correlation alerts to stop simulated attacks in their tracks.",
                    introAr: "يعمل الطلاب كمدافعين نشطين باستخدام {{Splunk}}. يستوردون سجلّات أمنية حقيقية، ويكتبون استعلامات بحث متقدّمة لاكتشاف الأنماط المشبوهة، ويبنون تنبيهات ارتباط لإيقاف الهجمات المحاكاة في مسارها.",
                    image: gifThreatTracker,
                    isGif: true,
                    alt: "Threat Tracker SIEM dashboard",
                  },
                  {
                    id: "p2",
                    title: "Professional Profile Building",
                    titleAr: "بناء الملفّ المهني",
                    intro: "After securing their network, students learn to communicate their findings to stakeholders and build a professional LinkedIn profile to formally showcase their cybersecurity expertise to the world.",
                    introAr: "بعد تأمين شبكتهم، يتعلّم الطلاب توصيل نتائجهم لأصحاب القرار وبناء ملفّ {{LinkedIn}} احترافي لعرض خبرتهم في الأمن السيبراني رسمياً للعالم.",
                    image: linkedinProfileImg,
                    isGif: false,
                    alt: "Student presenting cybersecurity findings",
                  },
                ];
                return (
                  <div className="space-y-12 sm:space-y-16">
                    {items.map((p, idx) => {
                      const imageFirst = idx % 2 === 1;
                      const TextBlock = (
                        <div>
                          <EditableText id={`g10m2-capstone-${p.id}-title`} as="h3" defaultValue={p.title} valueAr={p.titleAr} className="text-[22px] sm:text-[28px] font-semibold text-primary mb-4" />
                          <EditableText id={`g10m2-capstone-${p.id}-intro`} as="p" defaultValue={p.intro} valueAr={p.introAr} className="text-muted-foreground leading-relaxed mb-4" />
                        </div>
                      );
                      const ImageBlock = (
                        <div
                          style={{ maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 32px)" }}
                          className={"w-full mx-auto overflow-hidden rounded-3xl " + (p.isGif ? "aspect-[40/27] bg-primary-soft flex items-center justify-center" : "aspect-[40/27]")}
                        >
                          {p.isGif ? (
                            <img src={p.image} alt={p.alt} loading="eager" decoding="async" className="w-full h-full block object-contain" />
                          ) : (
                            <EditableImage id={`g10m2-capstone-${p.id}-image`} defaultSrc={p.image} alt={p.alt} loading="lazy" className="!w-full !h-full block object-cover" />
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
        {/* ============================== END MODULE 2 ============================== */}
      </main>
    </>
  );
}
