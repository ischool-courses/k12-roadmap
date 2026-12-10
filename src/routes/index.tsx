import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import {
  Code2,
  Rocket,
  Briefcase,
  ArrowRight,
  Bot,
  Smartphone,
  ShieldCheck,
  Box,
  Palette,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { EducationalApproach } from "@/components/EducationalApproach";
import { BeyondTheScreen } from "@/components/BeyondTheScreen";
import { useLang } from "@/components/i18n/LanguageContext";
import { GRADES } from "@/lib/curriculum";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "iSchool K-12 Coding & Tech Roadmap" },
      {
        name: "description",
        content:
          "The complete K-12 coding and technology curriculum. From block-based logic to AI and 3D game engineering — turning screen time into professional skills.",
      },
      { property: "og:title", content: "iSchool K-12 Coding & Tech Roadmap" },
      {
        property: "og:description",
        content:
          "From block-based logic to AI and 3D game engineering. The most comprehensive K-12 tech roadmap.",
      },
    ],
  }),
  component: HomePage,
});

const PILLARS = [
  {
    icon: Code2,
    title: "Play to Pro",
    titleAr: "من اللعب إلى الاحتراف",
    desc: "We transition students smoothly from visual block-based coding in early years to writing raw, professional text-based code (Python, C#, GDScript).",
    descAr: "ننقل الطلاب بسلاسة من البرمجة المرئية بالكتل في السنوات المبكّرة إلى كتابة شيفرة نصّية احترافية {{Python}} و{{C#}} و{{GDScript}}.",
  },
  {
    icon: Rocket,
    title: "Real-World Projects",
    titleAr: "مشاريع من الواقع",
    desc: "No boring theory. Every single module ends with a playable game, a live website, or a published app that students can proudly share.",
    descAr: "لا نظريات مملّة. كل وحدة تنتهي بلعبة قابلة للّعب، أو موقع منشور، أو تطبيق يفتخر الطلاب بمشاركته.",
  },
  {
    icon: Briefcase,
    title: "Industry Tools",
    titleAr: "أدوات الصناعة",
    desc: "Students don't just learn concepts; they master the actual software used by Fortune 500 companies, including Unity, Figma, and GitHub.",
    descAr: "الطلاب لا يتعلّمون المفاهيم فقط، بل يتقنون البرامج الفعلية التي تستخدمها كبرى الشركات مثل {{Unity}} و{{Figma}} و{{GitHub}}.",
  },
];

const PHASES = [
  {
    title: "Tech Explorers & AI Beginners",
    titleAr: "مستكشفو التكنولوجيا ومبتدئو الذكاء الاصطناعي",
    desc: "Young minds take their first steps into technology! Students build foundational logic using block-based coding and explore basic Artificial Intelligence by creating interactive stories and games that respond to face and hand gestures.",
    descAr: "العقول الصغيرة تخطو أولى خطواتها في التكنولوجيا! يبني الطلاب المنطق الأساسي عبر البرمجة بالكتل، ويستكشفون الذكاء الاصطناعي من خلال إنشاء قصص وألعاب تفاعلية تستجيب لإيماءات الوجه واليد.",
    icon: Bot,
    grades: [1, 2],
  },
  {
    title: "Arcade & AI Builders",
    titleAr: "صنّاع الأركيد والذكاء الاصطناعي",
    desc: "Turning screen time into creation time. Students master event-driven programming to build multi-screen mobile arcade apps, and dive into Artificial Intelligence by engineering interactive, voice-enabled Chatbots using Natural Language Processing.",
    descAr: "نحوّل وقت الشاشة إلى وقت إبداع. يتقن الطلاب البرمجة القائمة على الأحداث لبناء تطبيقات أركيد بشاشات متعدّدة، ويغوصون في الذكاء الاصطناعي عبر هندسة روبوتات دردشة صوتية تفاعلية باستخدام معالجة اللغة الطبيعية.",
    icon: Smartphone,
    grades: [3, 4],
  },
  {
    title: "Python Coders & 2D Game Developers",
    titleAr: "مبرمجو بايثون ومطوّرو ألعاب ثنائية الأبعاد",
    desc: "The leap to raw text-based programming! Students master Python fundamentals to build interactive games, then transition to the industry-standard Godot Engine to script, design, and publish their own 2D platformers.",
    descAr: "قفزة إلى البرمجة النصّية! يتقن الطلاب أساسيات {{Python}} لبناء ألعاب تفاعلية، ثم ينتقلون إلى محرّك {{Godot}} المعتمد صناعياً لكتابة وتصميم ونشر ألعاب منصّات ثنائية الأبعاد خاصّة بهم.",
    icon: Code2,
    grades: [5, 6],
  },
  {
    title: "UI/UX Designers & Mobile App Engineers",
    titleAr: "مصمّمو تجربة المستخدم ومهندسو تطبيقات الموبايل",
    desc: "Design it, then engineer it. Students master Figma to wireframe and prototype apps, then hand-code six real Flutter and Dart apps, scale them with AI tools like GitHub Copilot and Google Antigravity, and ship them live on Firebase.",
    descAr: "صمّمه ثم اهندسه. يتقن الطلاب {{Figma}} لرسم الهياكل وبناء النماذج الأولية، ثم يكتبون بأيديهم ستّة تطبيقات حقيقية بـ {{Flutter}} و{{Dart}}، ويوسّعونها بأدوات ذكاء اصطناعي مثل {{GitHub Copilot}} و{{Google Antigravity}}، وينشرونها مباشرة على {{Firebase}}.",
    icon: Palette,
    grades: [7, 8],
  },
  {
    title: "Full-Stack Web & Cyber Warriors",
    titleAr: "مطوّرو الويب الشامل ومحاربو الأمن السيبراني",
    desc: "Building and securing the web. Students hand-code responsive sites and JavaScript apps, build their own Node.js and MongoDB backends with secure logins and server-side AI, then step into the role of ethical hackers to audit and secure vulnerable systems.",
    descAr: "بناء الويب وحمايته. يكتب الطلاب بأيديهم مواقع متجاوبة وتطبيقات {{JavaScript}}، ويبنون خوادمهم الخاصة بـ {{Node.js}} و{{MongoDB}} مع تسجيل دخول آمن وذكاء اصطناعي من جهة الخادم، ثم يتقمّصون دور المخترقين الأخلاقيين لتدقيق الأنظمة المكشوفة وحمايتها.",
    icon: ShieldCheck,
    grades: [9, 10],
  },
  {
    title: "3D Games Engineers & Data Scientists",
    titleAr: "مهندسو الألعاب ثلاثية الأبعاد وعلماء البيانات",
    desc: "College and career ready. Students engineer 3D Augmented Reality games and smart NPC AI using Unity and C#, before mastering Python data science libraries to analyze massive datasets and train Machine Learning models.",
    descAr: "جاهزون للجامعة والمهنة. يهندس الطلاب ألعاب واقع مُعزَّز ثلاثية الأبعاد وذكاء اصطناعي لشخصيات {{NPC}} باستخدام {{Unity}} و{{C#}}، قبل أن يتقنوا مكتبات علم البيانات في {{Python}} لتحليل بيانات ضخمة وتدريب نماذج تعلّم الآلة.",
    icon: Box,
    grades: [11, 12],
  },
];

const TECH_STACK = [
  "Python", "Unity", "Godot", "Figma", "Flutter", "Dart", "Firebase",
  "GitHub", "Cursor", "Tailwind CSS", "Node.js", "MongoDB", "Gemini API",
  "C#", "Canva", "Itch.io",
];

function HomePage() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const journeyRef = useRef<HTMLElement>(null);

  const scrollToJourney = () => {
    journeyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-[#F0F8FF]">
      <SiteHeader />

      {/* HERO */}
      <section
        className="relative overflow-hidden py-20 sm:py-24 md:py-28"
        style={{
          background:
            "radial-gradient(1100px 500px at 50% -10%, #DDEEFF 0%, transparent 60%), linear-gradient(to bottom, #F0F8FF 0%, #FFFFFF 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-[34px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-bold leading-[1.08] tracking-tight text-[#0A1F44] mb-7 text-balance">
            <span className="block">{ar ? "جيل اليوم." : "Today's Generation."}</span>
            <span className="block text-primary">{ar ? "قادة تكنولوجيا الغد." : "Tomorrow's Tech Leaders."}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10 text-pretty">
            {ar
              ? "من البرمجة بالكتل إلى الذكاء الاصطناعي وهندسة الألعاب ثلاثية الأبعاد. استكشف أشمل خريطة تعليمية للبرمجة والتكنولوجيا في مراحل K-12، مصمَّمة لتحويل وقت الشاشة إلى مهارات احترافية."
              : "From block-based logic to Artificial Intelligence and 3D Game Engineering. Explore the most comprehensive K-12 coding and technology roadmap designed to turn screen time into professional skills."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={scrollToJourney}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-[#F56A00] text-white font-semibold text-base hover:bg-[#E55F00] transition-all shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 hover:-translate-y-0.5"
            >
              {ar ? "استكشف المنهج" : "Explore the Curriculum"}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
            <Link
              to="/grade-1"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-white text-[#0A1F44] font-semibold text-base border-2 border-[#0A1F44]/10 hover:border-[#0A1F44]/30 transition-all hover:-translate-y-0.5"
            >
              {ar ? "ابدأ من الصفّ الأول" : "Start at Grade 1"}
            </Link>
          </div>
        </div>

        <nav
          aria-label={ar ? "الصفوف" : "Grades"}
          className="relative max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-20"
        >
          <ol className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {GRADES.map((g, i) => (
              <li key={g.g}>
                <Link
                  to={`/grade-${g.g}` as "/grade-1"}
                  className="group flex h-full flex-col gap-1 rounded-2xl border border-[#E6EDF1] bg-white/80 px-3 py-3 text-start transition-[border-color,background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-soft focus-visible:border-primary"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#B04A00]">
                    {ar ? `الصفّ ${g.g}` : `Grade ${g.g}`}
                  </span>
                  <span className="text-[13px] sm:text-sm font-semibold leading-snug text-[#0A1F44] group-hover:text-primary">
                    {ar ? g.ar : g.en}
                  </span>
                  <span
                    aria-hidden
                    className="mt-auto h-1 rounded-full bg-primary/15"
                  >
                    <span
                      className="block h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
                      style={{ width: `${((i + 1) / 12) * 100}%` }}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* PILLARS */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F44] tracking-tight">
              {ar ? "مختلفون بالتصميم." : "Built different. By design."}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="group bg-white rounded-2xl p-8 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] hover:shadow-[0_12px_40px_rgba(10,31,68,0.08)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F0F8FF] text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <p.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">{ar ? p.titleAr : p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{ar ? p.descAr : p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section
        ref={journeyRef}
        className="py-20 sm:py-24 px-4 sm:px-6 bg-[#F0F8FF]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F44] tracking-tight mb-4">
              {ar ? "ستّة مستويات. خارطة طريق واحدة." : "Six Levels. One Roadmap."}
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              {ar ? "تدرّج متواصل من أوّل نقرة إلى أوّل التزام برمجي." : "A continuous progression from first click to first commit."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PHASES.map((phase, idx) => (
              <div
                key={phase.title}
                className="group relative bg-white rounded-2xl p-8 sm:p-10 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] hover:shadow-[0_20px_50px_rgba(10,31,68,0.1)] hover:-translate-y-1 transition-[transform,box-shadow] duration-300 ease-out flex flex-col"
              >
                <div className="relative flex flex-1 flex-col">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                      <phase.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0A1F44]">
                        {ar ? `المستوى ${idx + 1}` : `Level ${idx + 1}`}
                      </div>
                      <div className="text-sm font-medium text-slate-600">
                        {ar ? `الصفّان ${phase.grades[0]} و${phase.grades[1]}` : `Grades ${phase.grades[0]} & ${phase.grades[1]}`}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-[28px] leading-tight font-bold text-[#0A1F44] mb-3 tracking-tight text-balance">
                    {ar ? phase.titleAr : phase.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">{ar ? phase.descAr : phase.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {phase.grades.map((g) => (
                      <Link
                        key={g}
                        to={`/grade-${g}` as "/grade-1"}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F0F8FF] hover:bg-primary hover:text-white text-primary px-3.5 py-1.5 text-sm font-semibold transition-colors"
                      >
                        {ar ? `الصفّ ${g}` : `Grade ${g}`}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATIONAL APPROACH */}
      <EducationalApproach />

      {/* BEYOND THE SCREEN */}
      <BeyondTheScreen />

      {/* TECH STACK */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F44] tracking-tight">
              {ar ? "أتقن أدوات المهنة" : "Master the Tools of the Trade"}
            </h2>
          </div>

          <div className="relative" aria-label={ar ? "الأدوات" : "Tools"} role="list">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div className="flex overflow-hidden group">
              <div className="flex shrink-0 gap-4 animate-marquee">
                {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                  <div
                    key={i}
                    role={i < TECH_STACK.length ? "listitem" : undefined}
                    aria-hidden={i >= TECH_STACK.length || undefined}
                    className="shrink-0 px-7 py-4 rounded-2xl bg-[#F0F8FF] border border-[#E6EDF1] text-[#0A1F44] font-semibold text-lg hover:bg-primary hover:text-white hover:border-primary hover:-translate-y-1 transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 sm:px-6 bg-[#0A1F44] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            {ar ? "جاهز لبدء الرحلة؟" : "Ready to start the journey?"}
          </h2>
          <p className="text-white/70 mb-8">
            {ar ? "اختر صفّاً واستكشف المنهج الكامل بمشاريعه وأدواته." : "Pick a grade and explore the complete curriculum, projects, and tools."}
          </p>
          <Link
            to="/grade-1"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-[#F56A00] text-white font-semibold hover:bg-[#E55F00] transition-all shadow-lg hover:-translate-y-0.5"
          >
            {ar ? "ابدأ من الصفّ الأول" : "Start at Grade 1"}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </main>
  );
}
