/** Prefix an app path with the deploy base (e.g. "/k12-roadmap" on GitHub Pages). */
export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
