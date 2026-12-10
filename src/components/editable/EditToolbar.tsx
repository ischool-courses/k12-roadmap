import { useState } from "react";
import { useEditable } from "./EditableContext";
import { Pencil, Check, RotateCcw, Copy, ClipboardCheck } from "lucide-react";

const STORAGE_KEY = "lovable.editable.content.v1";

export function EditToolbar() {
  const { editing, setEditing, resetAll } = useEditable();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let store: Record<string, string> = {};
    try {
      store = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {}
    const json = JSON.stringify(store, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = json;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <div data-pdf-hide className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      {editing && (
        <>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-2 text-sm font-semibold shadow-pop hover:bg-muted"
            title="Copy all edits as JSON"
          >
            {copied ? (
              <>
                <ClipboardCheck className="w-4 h-4" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copy Edits JSON
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirm("Reset all edits to defaults?")) resetAll();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-2 text-sm font-semibold shadow-pop hover:bg-muted"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </>
      )}
      <button
        type="button"
        onClick={() => setEditing(!editing)}
        className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-pop hover:opacity-90"
      >
        {editing ? (
          <>
            <Check className="w-4 h-4" /> Done
          </>
        ) : (
          <>
            <Pencil className="w-4 h-4" /> Edit page
          </>
        )}
      </button>
    </div>
  );
}
