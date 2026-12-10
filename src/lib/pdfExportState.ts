import { useSyncExternalStore } from "react";

let exporting = false;
const listeners = new Set<() => void>();

export function setPdfExporting(value: boolean) {
  if (exporting === value) return;
  exporting = value;
  listeners.forEach((l) => l());
}

export function getPdfExporting() {
  return exporting;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useIsPdfExporting() {
  return useSyncExternalStore(
    subscribe,
    () => exporting,
    () => false,
  );
}
