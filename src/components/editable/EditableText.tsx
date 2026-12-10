import { useEffect, useRef, type ElementType } from "react";
import { useEditable } from "./EditableContext";
import { useLang, renderBiDi } from "@/components/i18n/LanguageContext";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  defaultValue: string;
  /** Optional Arabic translation. May contain {{English}} markers for technical terms. */
  valueAr?: string;
  as?: ElementType;
  className?: string;
};

export function EditableText({ id, defaultValue, valueAr, as, className }: Props) {
  const Tag = (as || "span") as ElementType;
  const { editing, get, set } = useEditable();
  const { lang } = useLang();
  const ref = useRef<HTMLElement>(null);

  const storageKey = lang === "ar" ? `${id}__ar` : id;
  const fallback = lang === "ar" ? (valueAr ?? defaultValue) : defaultValue;
  const value = get(storageKey) ?? fallback;

  // Keep DOM in sync when value changes (lang switch, reset, etc.)
  useEffect(() => {
    if (ref.current && ref.current.innerText !== value) {
      // When editing we keep raw text; otherwise React renders bidi-aware children
      if (editing) ref.current.innerText = value;
    }
  }, [value, editing]);

  const isAr = lang === "ar";

  return (
    <Tag
      ref={ref as never}
      className={cn(
        className,
        editing &&
          "outline-dashed outline-2 outline-primary/60 outline-offset-2 rounded-sm cursor-text focus:outline-primary",
      )}
      contentEditable={editing}
      suppressContentEditableWarning
      spellCheck={editing}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        const next = e.currentTarget.innerText.trim();
        if (next !== value) set(storageKey, next);
      }}
    >
      {editing ? value : isAr ? renderBiDi(value) : value}
    </Tag>
  );
}
