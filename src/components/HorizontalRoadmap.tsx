import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";
import { EditableText } from "@/components/editable/EditableText";
import { useIsPdfExporting } from "@/lib/pdfExportState";
import type { Lesson } from "./ModuleStep";

export type ModuleData = {
  id: string;
  badge: string;
  badgeAr?: string;
  title: string;
  titleAr?: string;
  body: string;
  bodyAr?: string;
  skill: string;
  lessons: (Lesson & { titleAr?: string; outputAr?: string })[];
};

type Props = {
  modules: ModuleData[];
};

export function HorizontalRoadmap({ modules }: Props) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const isExporting = useIsPdfExporting();

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="relative w-full">
      <div className="relative grid grid-cols-3 gap-3 sm:gap-5 md:gap-8 items-start">
        {modules.map((m, i) => {
          const isOpen = isExporting || openIds.has(m.id);
          return (
            <div key={m.id} className="relative flex flex-col gap-4">
              <button
                type="button"
                onClick={() => toggle(m.id)}
                aria-expanded={isOpen}
                className="group relative text-left overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-5 md:p-6 shadow-soft hover:shadow-pop transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/15" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="relative w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-pop ring-2 ring-primary text-primary shrink-0">
                      <MapPin className="w-4 h-4" strokeWidth={2.5} />
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-[0.6rem] font-semibold flex items-center justify-center border-2 border-background">
                        {i + 1}
                      </span>
                    </div>
                    <ChevronDown
                      className={
                        "w-4 h-4 text-muted-foreground transition-transform duration-300 " +
                        (isOpen ? "rotate-180" : "")
                      }
                    />
                  </div>
                  <EditableText
                    id={`hroadmap-${m.id}-badge`}
                    as="div"
                    defaultValue={m.badge}
                    valueAr={m.badgeAr}
                    className="font-mono-eyebrow text-primary mb-2 text-[0.6rem] sm:text-xs"
                  />
                  <EditableText
                    id={`hroadmap-${m.id}-title`}
                    as="h3"
                    defaultValue={m.title}
                    valueAr={m.titleAr}
                    className="text-base sm:text-lg md:text-xl font-semibold tracking-tight mb-2"
                  />
                  <EditableText
                    id={`hroadmap-${m.id}-body`}
                    as="p"
                    defaultValue={m.body}
                    valueAr={m.bodyAr}
                    className="hidden sm:block text-muted-foreground text-xs md:text-sm leading-relaxed"
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-soft">
                      <ul className="space-y-2">
                        {m.lessons.map((l) => (
                          <li
                            key={l.id}
                            className="flex flex-col gap-1 rounded-xl border border-border bg-background px-3 py-2"
                          >
                            <EditableText
                              id={`hroadmap-lesson-${l.id}-title`}
                              as="span"
                              defaultValue={l.title}
                              valueAr={l.titleAr}
                              className="font-semibold text-foreground text-xs sm:text-sm"
                            />
                            <EditableText
                              id={`hroadmap-lesson-${l.id}-output`}
                              as="span"
                              defaultValue={l.output}
                              valueAr={l.outputAr}
                              className="font-mono-eyebrow text-accent text-[0.6rem] break-words"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
