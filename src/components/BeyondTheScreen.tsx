import { Brain, Megaphone, Puzzle, ShieldCheck } from "lucide-react";
import { useLang } from "@/components/i18n/LanguageContext";

const SKILLS = [
  {
    icon: Brain,
    title: "Resilience",
    titleAr: "المرونة",
    desc: "Code rarely works on the first try. We teach kids how to embrace mistakes and 'debug' problems without giving up.",
    descAr: "نادراً ما تعمل الشيفرة من المحاولة الأولى. نعلّم الأطفال كيف يتقبّلون الأخطاء ويعالجون المشاكل دون استسلام.",
  },
  {
    icon: Megaphone,
    title: "Communication",
    titleAr: "التواصل",
    desc: "Through team discussions and final presentations, students learn how to articulate complex ideas clearly.",
    descAr: "من خلال النقاشات الجماعية والعروض التقديمية النهائية، يتعلّم الطلاب كيفية التعبير عن الأفكار المعقّدة بوضوح.",
  },
  {
    icon: Puzzle,
    title: "Logical Thinking",
    titleAr: "التفكير المنطقي",
    desc: "Breaking down massive problems into small, manageable steps, a skill they will use in every school subject.",
    descAr: "تقسيم المشكلات الكبيرة إلى خطوات صغيرة يمكن التحكّم بها، مهارة يستخدمونها في كل مادة دراسية.",
  },
  {
    icon: ShieldCheck,
    title: "Digital Citizenship",
    titleAr: "المواطنة الرقمية",
    desc: "Understanding how technology impacts the world, ensuring they become responsible, ethical digital leaders.",
    descAr: "فهم كيف تؤثّر التكنولوجيا على العالم، لضمان أن يصبحوا قادة رقميين مسؤولين وأخلاقيين.",
  },
];

export function BeyondTheScreen() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 bg-[#F0F8FF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0A1F44] tracking-tight mb-4">
            {ar ? "نُعلّمهم البرمجة. فيتعلّمون كيف يفكّرون." : "We teach code. They learn how to think."}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            {ar ? "النتائج الحقيقية تتجاوز حدود الشاشة بكثير." : "The real outcomes go far beyond the screen."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl p-7 border border-[#E6EDF1] shadow-[0_2px_20px_rgba(10,31,68,0.04)] hover:shadow-[0_12px_40px_rgba(10,31,68,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F0F8FF] text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                <s.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-2.5 tracking-tight">
                {ar ? s.titleAr : s.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">{ar ? s.descAr : s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
