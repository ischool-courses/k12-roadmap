import { EditableText } from "@/components/editable/EditableText";
import type { ModuleData } from "./HorizontalRoadmap";

type Props = { modules: ModuleData[] };

function stripBadge(badge: string) {
  const parts = badge.split("·").map((s) => s.trim());
  return parts[parts.length - 1];
}

export function TimelineRoadmap({ modules }: Props) {
  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Connecting line (desktop) */}
      <div
        aria-hidden
        className="hidden md:block absolute top-7 left-0 right-0 h-px bg-border"
        style={{
          left: `calc((100% / ${modules.length}) / 2)`,
          right: `calc((100% / ${modules.length}) / 2)`,
        }}
      />

      <div
        className="grid grid-cols-1 md:gap-8 gap-10 relative"
        style={{ gridTemplateColumns: `repeat(${modules.length}, minmax(0,1fr))` }}
      >
        {modules.map((m, i) => {
          const subtitleEn = stripBadge(m.badge);
          const subtitleAr = m.badgeAr ? stripBadge(m.badgeAr) : undefined;

          return (
            <div key={m.id} className="relative flex flex-col items-center text-center">
              {/* Numbered dot */}
              <div className="relative z-10 mb-5 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-semibold shadow-pop ring-4 ring-background">
                {String(i + 1).padStart(2, "0")}
              </div>

              <EditableText
                id={`tline-${m.id}-sub`}
                as="div"
                defaultValue={subtitleEn}
                valueAr={subtitleAr}
                className="font-mono-eyebrow text-accent mb-2 text-[0.7rem]"
              />
              <EditableText
                id={`tline-${m.id}-title`}
                as="h3"
                defaultValue={m.title}
                valueAr={m.titleAr}
                className="text-base sm:text-lg font-semibold tracking-tight mb-2 text-foreground leading-snug"
              />
              <EditableText
                id={`tline-${m.id}-body`}
                as="p"
                defaultValue={m.body}
                valueAr={m.bodyAr}
                className="text-sm text-muted-foreground leading-relaxed max-w-xs"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
