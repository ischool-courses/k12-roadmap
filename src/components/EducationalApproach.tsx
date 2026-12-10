import { useState } from "react";
import {
  Eye,
  Play,
  Wrench,
  Hammer,
  Repeat,
  Lightbulb,
  Code2,
  Trophy,
  Bug,
} from "lucide-react";
import { useLang } from "@/components/i18n/LanguageContext";

const CONFIDENCE_STEPS = [
  {
    key: "Read & Predict",
    keyAr: "اقرأ وتوقّع",
    icon: Eye,
    desc: "Students look at working code and guess what it does, building logic without the pressure of typing.",
    descAr: "ينظر الطلاب إلى شيفرة جاهزة ويخمّنون ما تفعله، فيبنون المنطق دون ضغط الكتابة.",
  },
  {
    key: "Run & Explore",
    keyAr: "شغّل واستكشف",
    icon: Play,
    desc: "They run the game to see if they were right, turning learning into a fun investigation.",
    descAr: "يشغّلون اللعبة ليتأكّدوا من صحّة توقّعاتهم، فيتحوّل التعلّم إلى مغامرة استكشاف ممتعة.",
  },
  {
    key: "Modify",
    keyAr: "عدّل",
    icon: Wrench,
    desc: "They tweak the code (like changing a character's speed) to safely see what happens.",
    descAr: "يعدّلون الشيفرة (مثل تغيير سرعة الشخصية) ليروا النتيجة بأمان.",
  },
  {
    key: "Create",
    keyAr: "ابتكر",
    icon: Hammer,
    desc: "Finally, they build their own project with total confidence.",
    descAr: "وأخيراً يبنون مشروعهم الخاص بثقة كاملة.",
  },
];

function ConfidencePathway() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const [active, setActive] = useState(0);
  return (
    <div className="bg-white rounded-2xl p-7 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] h-full flex flex-col">
      <h3 className="text-2xl font-bold text-[#0A1F44] mb-1 tracking-tight">
        {ar ? "نبني الثقة، لا الإحباط." : "Build Confidence, Not Frustration."}
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        {ar ? "لا نجبر الأطفال أبداً على كتابة الشيفرة من الصفر في أول يوم." : "We never force kids to write code from scratch on day one."}
      </p>

      <div className="space-y-2 flex-1">
        {CONFIDENCE_STEPS.map((s, i) => {
          const isActive = i === active;
          const Icon = s.icon;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`w-full text-left rounded-xl border transition-all ${
                isActive
                  ? "border-primary bg-[#F0F8FF] shadow-sm"
                  : "border-[#E6EDF1] bg-white hover:border-primary/40"
              }`}
            >
              <div className="flex items-center gap-3 p-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-[#F0F8FF] text-primary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">
                      0{i + 1}
                    </span>
                    <span className="font-bold text-[#0A1F44]">{ar ? s.keyAr : s.key}</span>
                  </div>
                  {isActive && (
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed animate-fade-in">
                      {ar ? s.descAr : s.desc}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CollaborativeCoding() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const [mode, setMode] = useState<"Old" | "Live">("Old");
  const isOld = mode === "Old";
  return (
    <div className="bg-white rounded-2xl px-5 py-7 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] h-full flex flex-col">
      <h3 className="text-2xl font-bold text-[#0A1F44] mb-1 tracking-tight">
        {ar ? "حلّ المشكلات في الوقت الفعلي." : "Real-Time Problem Solving."}
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        {ar ? "لا نعرض الإجابة النهائية فقط، بل نعلّمهم كيف يفكّرون." : "We don't just show the final answer. We teach them how to think."}
      </p>

      <div className="relative bg-[#F0F8FF] rounded-full p-1.5 grid grid-cols-2 mb-6">
        <span
          className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-white shadow-[0_2px_10px_rgba(5,111,236,0.15)] border border-[#E6EDF1] transition-transform duration-300 ease-out ${
            isOld ? "translate-x-0" : "translate-x-full"
          }`}
        />
        {(["Old", "Live"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`relative z-10 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              mode === m ? "text-primary" : "text-slate-500"
            }`}
          >
            {ar
              ? m === "Old" ? "الطريقة القديمة" : "طريقتنا"
              : m === "Old" ? "The Old Way" : "Our Approach"}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mb-5">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all duration-500 ${
            isOld ? "bg-primary scale-110 shadow-lg shadow-blue-500/20" : "bg-slate-200 text-slate-400"
          }`}
        >
          <Bug className="w-6 h-6" />
        </div>
        <Repeat className="w-5 h-5 text-[#F56A00]" />
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all duration-500 ${
            !isOld ? "bg-primary scale-110 shadow-lg shadow-blue-500/20" : "bg-slate-200 text-slate-400"
          }`}
        >
          <Wrench className="w-6 h-6" />
        </div>
      </div>

      <div
        key={mode}
        className="bg-[#F0F8FF] rounded-xl p-5 flex-1 animate-fade-in"
      >
        <div className="text-sm font-bold text-primary mb-2">
          {ar
            ? isOld ? "الطريقة القديمة (شيفرة جاهزة)" : "طريقتنا (تصحيح مباشر)"
            : isOld ? "The Old Way (Finished Code)" : "Our Approach (Live Debugging)"}
        </div>
        <p className="text-slate-700 leading-relaxed">
          {ar
            ? isOld
              ? "الفصول التقليدية تعرض شيفرة جاهزة فقط. وإذا تعثّر الطفل، يصاب بالإحباط لأنه لا يعرف كيف يصلح المشكلة."
              : "مدرّسونا يكتبون الشيفرة مباشرةً، بأخطائها وكل شيء! فيتعلّم الأطفال مهارة واقعية أساسية وهي 'التصحيح البرمجي' وحلّ المشاكل جنباً إلى جنب مع خبير."
            : isOld
              ? "Traditional classes just show finished code. If a child gets stuck, they get frustrated because they don't know how to fix it."
              : "Our instructors code live, mistakes and all! Kids learn the vital real-world skill of 'debugging' and fixing problems alongside an expert."}
        </p>
      </div>
    </div>
  );
}

const JOURNEY_NODES = [
  {
    key: "Imagine",
    keyAr: "تخيّل",
    icon: Lightbulb,
    desc: "Brainstorming ideas, sketching out characters, and planning the logic.",
    descAr: "توليد الأفكار، ورسم الشخصيات، والتخطيط للمنطق البرمجي.",
  },
  {
    key: "Build",
    keyAr: "ابنِ",
    icon: Code2,
    desc: "Applying the code to bring their unique app, game, or AI chatbot to life.",
    descAr: "تطبيق الشيفرة لإحياء تطبيقهم الفريد أو لعبتهم أو روبوت الدردشة الذكي.",
  },
  {
    key: "Present",
    keyAr: "قدّم",
    icon: Trophy,
    desc: "The best part! Presenting their finished project to parents and peers with pride.",
    descAr: "أفضل جزء! تقديم مشروعهم النهائي أمام الأهل والزملاء بكل فخر.",
  },
];

function RealWorldCreators() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const [active, setActive] = useState(0);
  return (
    <div className="bg-white rounded-2xl p-7 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] h-full flex flex-col">
      <h3 className="text-2xl font-bold text-[#0A1F44] mb-1 tracking-tight">
        {ar ? "من مستهلكين إلى صنّاع." : "From Consumers to Creators."}
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        {ar ? "كل درس يقود إلى مشروع حقيقي ملموس يمكنك اللعب به في المنزل." : "Every lesson builds towards a real, tangible project you can play at home."}
      </p>

      <div className="relative py-6 mb-2">
        <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-[#E6EDF1] -translate-y-1/2" />
        <div
          className="absolute top-1/2 left-[10%] h-0.5 bg-primary -translate-y-1/2 transition-all duration-500"
          style={{ width: `${(active / (JOURNEY_NODES.length - 1)) * 80}%` }}
        />
        <div className="relative flex justify-between px-[6%]">
          {JOURNEY_NODES.map((n, i) => {
            const isActive = i === active;
            const isPast = i < active;
            const Icon = n.icon;
            return (
              <button
                key={n.key}
                type="button"
                onClick={() => setActive(i)}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                    isActive
                      ? "bg-[#F56A00] border-[#F56A00] text-white scale-110 shadow-lg shadow-orange-500/30"
                      : isPast
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-[#E6EDF1] text-slate-400 group-hover:border-primary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-xs font-bold transition-colors ${
                    isActive ? "text-[#F56A00]" : "text-[#0A1F44]"
                  }`}
                >
                  {ar ? n.keyAr : n.key}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={active}
        className="bg-[#F0F8FF] rounded-xl p-5 flex-1 animate-fade-in"
      >
        <div className="text-sm font-bold text-primary mb-2">
          {ar ? JOURNEY_NODES[active].keyAr : JOURNEY_NODES[active].key}
        </div>
        <p className="text-slate-700 leading-relaxed">
          {ar ? JOURNEY_NODES[active].descAr : JOURNEY_NODES[active].desc}
        </p>
      </div>
    </div>
  );
}

export function EducationalApproach() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F44] tracking-tight mb-4">
            {ar ? "كيف نعلّم، لا ماذا نعلّم فقط." : "How We Teach, Not Just What."}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            {ar ? "ثلاثة مبادئ تُشكّل كل مستوى." : "Three principles that shape every level."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <ConfidencePathway />
          <CollaborativeCoding />
          <RealWorldCreators />
        </div>
      </div>
    </section>
  );
}
