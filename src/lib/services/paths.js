import { asset, resolve } from '$app/paths';

// Compatibility helper for legacy `{base}` usages while migrating to asset()/resolve().
export const base = resolve('').replace(/\/$/, '');

export { asset, resolve };

// Resolve a relative href against the current URL into an app path suitable for resolve().
export function toRoutePath(href, currentUrl) {
  if (typeof href !== 'string') return href;
  if (href.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return href;

  const { pathname, search, hash } = new URL(href, currentUrl);
  const stripped =
    base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
  return (stripped || '/') + search + hash;
}
