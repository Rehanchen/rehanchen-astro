/**
 * Prefixes an internal path with Astro's configured `base` URL
 * so links and static assets work identically under `/rehanchen-astro/`
 * and at root `/` if moved to the root GitHub Pages repository later.
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
