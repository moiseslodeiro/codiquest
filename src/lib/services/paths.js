import { asset, resolve } from '$app/paths';

// Compatibility helper for legacy `{base}` usages while migrating to asset()/resolve().
export const base = resolve('').replace(/\/$/, '');

export { asset, resolve };
