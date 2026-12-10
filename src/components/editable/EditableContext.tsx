import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

const STORAGE_KEY = "lovable.editable.content.v1";

type Store = Record<string, string>;

type Ctx = {
  editing: boolean;
  setEditing: (v: boolean) => void;
  get: (key: string) => string | undefined;
  set: (key: string, value: string) => void;
  resetAll: () => void;
};

const EditableCtx = createContext<Ctx | null>(null);

function loadStore(): Store {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function EditableProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<Store>({});
  const [editing, setEditing] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStore(loadStore());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Store) => {
    setStore(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const set = useCallback(
    (key: string, value: string) => {
      const next = { ...store, [key]: value };
      persist(next);
    },
    [store, persist],
  );

  const get = useCallback(
    (key: string) => (hydrated ? store[key] : undefined),
    [store, hydrated],
  );

  const resetAll = useCallback(() => {
    persist({});
  }, [persist]);

  return (
    <EditableCtx.Provider value={{ editing, setEditing, get, set, resetAll }}>
      {children}
    </EditableCtx.Provider>
  );
}

export function useEditable() {
  const ctx = useContext(EditableCtx);
  if (!ctx) throw new Error("useEditable must be used within EditableProvider");
  return ctx;
}
