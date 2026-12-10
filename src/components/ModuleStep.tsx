import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";

export type Lesson = {
  id: string;
  title: string;
  topics: string[];
  output: string;
};

type Props = {
  index: number;
  side: "left" | "right";
  badge: string;
  title: string;
  body: string;
  lessons: Lesson[];
  softSkill: string;
};

export function ModuleStep({ index, side, badge, title, body, lessons, softSkill }: Props) {
  const isLeft = side === "left";

  return (
    <div className="relative">
      <div className="absolute left-5 top-6 z-10 -translate-x-1/2 md:left-1/2">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.05 }}
          className="relative"
        >
          <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-card flex items-center justify-center shadow-pop ring-4 ring-primary text-primary">
            <MapPin className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent text-accent-foreground text-[0.65rem] font-semibold flex items-center justify-center border-2 border-background">
              {index}
            </span>
          </div>
        </motion.div>
      </div>

      <div className="pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-16">
        <div className={isLeft ? "md:col-start-1 md:pr-12" : "md:col-start-2 md:pl-12"}>
          <ModuleCard badge={badge} title={title} body={body} lessons={lessons} softSkill={softSkill} />
        </div>
      </div>
    </div>
  );
}

function ModuleCard({
  badge,
  title,
  body,
  lessons,
  softSkill,
}: {
  badge: string;
  title: string;
  body: string;
  lessons: Lesson[];
  softSkill: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 md:p-8 shadow-soft transition-shadow duration-300 hover:shadow-pop"
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/15" />
      <div className="relative">
        <div className="font-mono-eyebrow text-primary mb-4">{badge}</div>
        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">{title}</h3>
        <p className="text-muted-foreground text-[15px] leading-relaxed mb-5">{body}</p>

        <ul className="space-y-2 mb-5">
          {lessons.map((l) => (
            <li
              key={l.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 rounded-xl border border-border bg-background px-3.5 py-2.5"
            >
              <span className="font-semibold text-foreground text-sm">{l.title}</span>
              <span className="font-mono-eyebrow text-accent text-[0.6rem] sm:text-right break-words">
                {l.output}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 rounded-2xl bg-accent-soft border border-[oklch(0.88_0.06_60)] p-3">
          <span className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white shrink-0">
            <Star className="w-4 h-4" fill="currentColor" />
          </span>
          <div className="leading-tight">
            <div className="font-mono-eyebrow text-accent text-[0.6rem]">Soft Skill Earned</div>
            <div className="font-semibold text-foreground text-sm">{softSkill}</div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
