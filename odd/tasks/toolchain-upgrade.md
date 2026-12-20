# Toolchain upgrade

Objective: migrate Svelte 4, SvelteKit 1, Vite 4, Vitest 1 and ESLint 8 to current versions inside an isolated worktree.
Worktree: `/home/moises/Workspace/codiquest-worktrees/toolchain-upgrade` (branch `chore/toolchain-upgrade`).
Checks: `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm run check:content`.

## Specs

- S1: Svelte 5 + SvelteKit 3 + Vite 8 + adapter-static 4, keeping the static deployment behaviour and prerender entries.
- S2: SvelteKit 3 config moved into `vite.config.js`; `svelte.config.js` removed; `vitePreprocess` replaces `svelte-preprocess`.
- S3: Vitest 5 with jsdom and component tests working.
- S4: ESLint 9 flat config with eslint-plugin-svelte 3 and eslint-config-prettier; keep project rules.
- S5: Prettier 3.10 with prettier-plugin-svelte 4; preserve generated docs pipeline and existing behaviour.
- S6: Leave Tailwind 3 and DaisyUI 4 untouched in this pass to avoid visual identity changes.

## Log

- L1: User request: create isolated worktree and upgrade Svelte/Vite/ESLint and related tooling.
- L2: Versions selected from current npm registry: svelte 5.62, kit 3.5.3, adapter-static 4.0.1, vite-plugin-svelte 7.3.3, vite 8.4.4, vitest 5.1.2, jsdom 31.3, @testing-library/svelte 5.4.2, eslint 9.39.5 (plugin-svelte 3.24.1 peer stops at 9), @eslint/js 9.39.5, eslint-plugin-svelte 3.24.1, eslint-config-prettier 10.2.0, globals 17.15.0, prettier 3.10.3, prettier-plugin-svelte 4.2.0. Removed @sveltejs/adapter-auto and svelte-preprocess.
- L3: Applied config migration: SvelteKit 3 plugin options moved from svelte.config.js to vite.config.js; adapter-static strict false; prerender entries computed in async config; vitePreprocess; removed svelte-preprocess and adapter-auto. Added $lib alias compatibility (deprecated warning in kit 3) and src/lib/services/paths.js exporting base from resolve('') for existing `{base}` usages.
- L4: Svelte 5 fixes: replaced string `onerror` attributes in Card, IconList and BreadCrumbs with `on:error` handlers; moved integer param matcher to src/params.js using defineParams; fixed raw `<nombre_modulo>` sample in docs; enabled css.lightningcss.errorRecovery for Tailwind 3/DaisyUI 4 star-hack CSS.
- L5: Vitest 5: jsdom environment, sveltekit plugin alias, browser conditions, prettier node alias for tool tests; component event tests use small Svelte harness components instead of removed component.$on; all 156 tests pass.
- L6: ESLint 9 flat config in eslint.config.js with @eslint/js, eslint-plugin-svelte flat/recommended, eslint-config-prettier/flat and globals. Disabled new plugin-svelte v3 rules svelte/no-navigation-without-resolve, svelte/require-each-key and svelte/valid-prop-names-in-kit-pages during this migration (tracked follow-up); no-unused-vars ignores caught errors.
- L7: Verification: `pnpm lint`, `pnpm test` (156/156), `pnpm run check:content`, `pnpm run build` and `pnpm run build:doc` green in the worktree. Tailwind 3 and DaisyUI 4 kept unchanged.
- L8: Follow-ups: migrate `$lib` imports to `#lib` or package imports to drop deprecated SvelteKit alias warning; migrate legacy Svelte 4 syntax to Svelte 5 runes to remove legacy-mode warnings; enable/fix the three new plugin-svelte rules; evaluate Tailwind 4 + DaisyUI 5 in a separate visual PR.
- L9: Fixed runtime 500 on SvelteKit 3: migrated `$app/stores` to `$app/state` in 10 components/routes and removed `$` prefixes from `$page`; updated Gap test mock. Verified /docs, /docs/instalacion-en-local, /docs/test and a module page load with no console errors.
- L10: Completed follow-ups: added package.json subpath imports `#lib`/`#lib/*` pointing to src/lib, replaced all `$lib` imports (app, tools, docs, generators) with `#lib`, and removed the deprecated SvelteKit `alias` config from vite/vitest. Enabled the three plugin-svelte v3 rules (no-navigation-without-resolve, require-each-key, valid-prop-names-in-kit-pages): internal links/goto now use resolve() from `$app/paths` (generated markdown links emit resolve expressions and templates import resolve), route page param exports became local consts, and each blocks have keys. Updated generator/renderer tests; `pnpm lint`, `pnpm test` (158/158), `pnpm run check:content`, `pnpm build` and runtime route checks pass with no alias deprecation warning.
- L11: Migrated legacy Svelte 4 syntax to Svelte 5 runes across components, templates and routes: `$props()` replacing `export let`, `$state`/`$derived`/`$derived.by`/`$effect` replacing legacy reactive state and `$:`, callback props (`onMessage`, `onCheckSolution`) replacing `createEventDispatcher` and component events, `children` snippets with `{@render}` replacing slots/`$$slots`, `onclick`/`onerror`/`onfocus`/`oninput`/`onkeydown` event attributes, class objects/arrays replacing `class:`, dynamic components/snippets replacing `<svelte:component>` and `{@const}`, and initial prop reads wrapped with `untrack` where intended. Updated test harnesses and fixed remaining a11y ignore comments. `pnpm lint`, `pnpm test` (158/158), `pnpm run check:content`, `pnpm build` (warning-free with `--logLevel warn`) and runtime route checks pass.
