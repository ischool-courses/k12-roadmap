import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useEditable } from "./EditableContext";
import { cn } from "@/lib/utils";
import { Move } from "lucide-react";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  minWidth?: number;
  minHeight?: number;
  axis?: "both" | "x" | "y";
};

type Size = { w?: number; h?: number };

function parseSize(raw: string | undefined): Size | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (v && typeof v === "object") return v;
  } catch {}
  return null;
}

export function EditableResizable({
  id,
  children,
  className,
  minWidth = 120,
  minHeight = 80,
  axis = "both",
}: Props) {
  const { editing, get, set } = useEditable();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const sizeKey = `${id}.size`;
  const size = parseSize(get(sizeKey));

  const onResizeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startW = size?.w ?? rect.width;
    const startH = size?.h ?? rect.height;
    const startX = e.clientX;
    const startY = e.clientY;
    setDragging(true);

    const move = (ev: PointerEvent) => {
      const next: Size = {};
      if (axis !== "y") next.w = Math.max(minWidth, Math.round(startW + (ev.clientX - startX)));
      if (axis !== "x") next.h = Math.max(minHeight, Math.round(startH + (ev.clientY - startY)));
      set(sizeKey, JSON.stringify(next));
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const style: CSSProperties = {};
  if (size?.w) style.width = size.w;
  if (size?.h) style.height = size.h;

  return (
    <div
      ref={wrapRef}
      style={style}
      className={cn(
        "relative",
        editing && "outline-2 outline-dashed outline-primary/40 outline-offset-2 rounded-[inherit]",
        className,
      )}
    >
      {children}
      {editing && (
        <>
          {(size?.w || size?.h) && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                set(sizeKey, "");
              }}
              className="absolute -top-3 -left-3 z-20 rounded-full bg-secondary text-secondary-foreground text-[0.6rem] px-2 py-0.5 shadow-pop border border-border"
              title="Reset size"
            >
              reset
            </button>
          )}
          <div
            onPointerDown={onResizeStart}
            className={cn(
              "absolute -bottom-2 -right-2 z-20 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-pop select-none",
              axis === "both" && "cursor-nwse-resize",
              axis === "x" && "cursor-ew-resize",
              axis === "y" && "cursor-ns-resize",
              dragging && "scale-110",
            )}
            title="Drag to resize"
          >
            <Move className="w-3 h-3" />
          </div>
        </>
      )}
    </div>
  );
}
