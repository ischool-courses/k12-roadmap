import { useEffect, useRef, useState } from "react";
import { EditableText } from "@/components/editable/EditableText";
import type { ModuleData } from "./HorizontalRoadmap";
import module01 from "@/assets/module-01.svg";
import module02 from "@/assets/module-02.svg";
import module03 from "@/assets/module-03.svg";

const DEFAULT_IMAGES = [module01, module02, module03];
const TINTS = ["bg-primary-soft", "bg-accent-soft", "bg-primary-soft"];
const NUM_COLORS = ["text-primary", "text-accent", "text-primary"];

function stripBadge(badge: string) {
  const parts = badge.split("·").map((s) => s.trim());
  return parts[parts.length - 1];
}

type Props = { modules: ModuleData[]; images?: string[]; hideSubtitle?: boolean };

export function VerticalRoadmap({ modules, images = DEFAULT_IMAGES, hideSubtitle = false }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setActiveIdx(bestIdx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [modules.length]);

  return (
    <div className="relative max-w-5xl mx-auto px-2 sm:px-0">
      {/* Vertical line: left on mobile, center on sm+ */}
      <div
        aria-hidden
        className="absolute top-6 bottom-6 w-px bg-border left-4 sm:left-1/2 sm:-translate-x-1/2"
      />

      <div className="space-y-8 sm:space-y-16">
        {modules.map((m, i) => {
          const onLeft = i % 2 === 0;
          const isActive = i === activeIdx;
          const subtitleEn = stripBadge(m.badge);
          const subtitleAr = m.badgeAr ? stripBadge(m.badgeAr) : undefined;
          const tint = TINTS[i % TINTS.length];
          const numColor = NUM_COLORS[i % NUM_COLORS.length];

          const SubtitleBtn = (
            <button
              type="button"
              onClick={() => setActiveIdx(i)}
              className={
                "font-semibold text-sm sm:text-base transition-colors " +
                (isActive
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary")
              }
            >
              <EditableText
                id={`vroad-${m.id}-modlabel`}
                as="span"
                defaultValue={hideSubtitle ? `Module ${i + 1}` : `Module ${i + 1}: `}
                valueAr={hideSubtitle ? `الوحدة ${i + 1}` : `الوحدة ${i + 1}: `}
              />
              {!hideSubtitle && (
                <EditableText
                  id={`vroad-${m.id}-sub`}
                  as="span"
                  defaultValue={subtitleEn}
                  valueAr={subtitleAr}
                />
              )}
            </button>
          );

          const Card = (
            <ModuleCard
              module={m}
              index={i}
              tint={tint}
              numColor={numColor}
              images={images}
            />
          );

          const Dot = (
            <button
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Module ${i + 1}`}
              className={
                "w-4 h-4 rounded-full border-2 border-primary transition-all " +
                (isActive ? "bg-primary" : "bg-background")
              }
            />
          );

          return (
            <div
              key={m.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="relative"
            >
              {/* Mobile layout */}
              <div className="sm:hidden">
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative z-10 grid place-items-center">
                    {Dot}
                  </span>
                  {SubtitleBtn}
                </div>
                <div className="ps-10">{Card}</div>
              </div>

              {/* Desktop layout */}
              <div className="hidden sm:grid sm:grid-cols-[1fr_40px_1fr] items-center gap-4">
                <div className={onLeft ? "" : "sm:text-end sm:pe-6"}>
                  {onLeft ? Card : SubtitleBtn}
                </div>
                <div className="flex justify-center">{Dot}</div>
                <div className={onLeft ? "sm:ps-6" : ""}>
                  {onLeft ? SubtitleBtn : Card}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ModuleCard({
  module: m,
  index,
  tint,
  numColor,
  images,
}: {
  module: ModuleData;
  index: number;
  tint: string;
  numColor: string;
  images: string[];
}) {
  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft flex flex-col sm:flex-row items-start text-start gap-3 sm:gap-5">
      <div className="shrink-0 w-20 h-20 flex items-center justify-center">
        <img
          src={images[index % images.length]}
          alt={`Module 0${index + 1}`}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0">
        <EditableText
          id={`vroad-${m.id}-title`}
          as="h3"
          defaultValue={m.title}
          valueAr={m.titleAr}
          className="text-lg sm:text-xl font-semibold mb-2 text-foreground"
        />
        <EditableText
          id={`vroad-${m.id}-body`}
          as="p"
          defaultValue={m.body}
          valueAr={m.bodyAr}
          className="text-sm text-muted-foreground leading-relaxed"
        />
      </div>
    </div>
  );
}
