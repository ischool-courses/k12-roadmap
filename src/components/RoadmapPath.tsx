import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

/**
 * Animated S-curve roadmap path.
 * - Wraps the module cards (passed via children) in a container.
 * - Renders a dashed background path + a brand-colored path that draws
 *   itself as the user scrolls through the section.
 * - On mobile, falls back to a vertical progress bar on the left.
 */
export function RoadmapPath({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const D =
    "M 100 40 C 100 200, 20 240, 20 400 C 20 560, 180 600, 180 760 C 180 920, 20 960, 20 1120 C 20 1280, 100 1320, 100 1560";

  return (
    <div ref={containerRef} className="relative mt-4">
      {/* Desktop S-curve SVG */}
      <svg
        className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 md:block"
        width="200"
        height="100%"
        viewBox="0 0 200 1600"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d={D}
          fill="none"
          stroke="var(--path-line)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="4 8"
        />
        <motion.path
          d={D}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>

      {/* Mobile vertical progress bar */}
      <div className="absolute left-5 top-0 bottom-0 w-[3px] bg-border md:hidden">
        <motion.div
          style={{ scaleY: pathLength, originY: 0 }}
          className="absolute inset-0 bg-primary"
        />
      </div>

      <div className="relative space-y-12 md:space-y-24">{children}</div>
    </div>
  );
}
