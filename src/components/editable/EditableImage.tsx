import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useEditable } from "./EditableContext";
import { useIsPdfExporting } from "@/lib/pdfExportState";
import { cn } from "@/lib/utils";
import { ImagePlus, Move } from "lucide-react";

type Props = {
  id: string;
  defaultSrc: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  /** Static image used when generating the PDF (replaces animated GIFs). */
  exportSrc?: string;
  /** Rendered instead of the <img> during PDF export (takes priority over exportSrc). */
  exportPlaceholder?: ReactNode;
  /** Ignore saved resize dimensions for layouts that must preserve natural image height. */
  ignoreCustomSize?: boolean;
};

type Size = { w: number; h: number };

function parseSize(raw: string | undefined): Size | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (typeof v?.w === "number" && typeof v?.h === "number") return v;
  } catch {}
  return null;
}

const TRANSPARENT_PX =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkAAIAAAoAAv/lxKUAAAAASUVORK5CYII=";

export function EditableImage({
  id,
  defaultSrc,
  alt,
  className,
  width,
  height,
  loading,
  exportSrc,
  exportPlaceholder,
  ignoreCustomSize,
}: Props) {
  const { editing, get, set } = useEditable();
  const isExporting = useIsPdfExporting();
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const rawSrc = get(id) ?? defaultSrc;
  const isGif = /\.gif(\?|$)/i.test(rawSrc);
  const showPlaceholder = isExporting && isGif && exportPlaceholder != null;
  const src =
    isExporting && isGif && !exportPlaceholder
      ? (exportSrc ?? TRANSPARENT_PX)
      : rawSrc;
  const sizeKey = `${id}.size`;
  const customSize = ignoreCustomSize ? null : parseSize(get(sizeKey));

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") set(id, result);
    };
    reader.readAsDataURL(file);
  };

  const onResizeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startW = customSize?.w ?? rect.width;
    const startH = customSize?.h ?? rect.height;
    const startX = e.clientX;
    const startY = e.clientY;
    setDragging(true);
    (e.target as Element).setPointerCapture?.(e.pointerId);

    const move = (ev: PointerEvent) => {
      const w = Math.max(60, Math.round(startW + (ev.clientX - startX)));
      const h = Math.max(60, Math.round(startH + (ev.clientY - startY)));
      set(sizeKey, JSON.stringify({ w, h }));
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const wrapStyle: CSSProperties = customSize
    ? { width: customSize.w, height: customSize.h }
    : {};

  const imgStyle: CSSProperties = customSize
    ? { width: "100%", height: "100%", objectFit: "contain" }
    : {};

  return (
    <div
      ref={wrapRef}
      style={wrapStyle}
      className={cn(
        "relative inline-flex items-center justify-center max-w-full",
        !customSize && "w-full h-full",
        editing && "ring-2 ring-primary/60 rounded-[inherit]",
      )}
    >
      {showPlaceholder ? (
        <div
          style={imgStyle}
          className={cn(
            "w-full h-full flex items-center justify-center bg-slate-800 text-white text-lg font-semibold text-center",
            className,
          )}
        >
          {exportPlaceholder}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          style={imgStyle}
          className={className}
        />
      )}
      {editing && (
        <>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute inset-0 flex items-center justify-center bg-background/70 text-foreground rounded-[inherit] opacity-0 hover:opacity-100 transition-opacity font-semibold"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 shadow-pop">
              <ImagePlus className="w-4 h-4" /> Replace image
            </span>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.currentTarget.value = "";
            }}
          />
          {customSize && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                set(sizeKey, "");
              }}
              className="absolute -top-2 -left-2 z-10 rounded-full bg-secondary text-secondary-foreground text-[0.6rem] px-2 py-0.5 shadow-pop border border-border"
              title="Reset size"
            >
              reset
            </button>
          )}
          <div
            onPointerDown={onResizeStart}
            className={cn(
              "absolute -bottom-2 -right-2 z-10 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-pop cursor-nwse-resize select-none",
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
