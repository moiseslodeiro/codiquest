# Architecture refactor

Objective: propose a maintainable, modular architecture and start the refactor with small verified units.
Branch: `refactor/architecture`. Delivery strategy: local commits on the branch, push/PR owned by the user.
Test runner: `pnpm test` (Vitest), `pnpm lint` (Prettier + ESLint), `pnpm build`.

## Specs

- S1: Use the skills `ub-mode`, `unslop-anything` and `humanizer` while working. Quote: "ten en cuenta usar skills como @ub-mode @unslop-anything @humanizer".
- S2: Propose a maintainable, modular architecture for the future. Quote: "propón una arquitectura que sea mantenible y modular para el futuro".
- S3: Start the refactoring now. Quote: "ok pues empieza la refactorización".
- S4: Include security guidance from `security-audit` in the architecture and refactor. Quote: "Y la seguridad con @security-audit".
- S5: Refactor in small verifiable units: tests first, then structure, with lint and build green after each unit.
- S6 (assumption): Structural refactor only; preserve current observable behavior and do not mix UI redesign with this phase.
- S7 (assumption): Generated files under `src/modules/**` stay reproducible from Markdown sources via `tools/`.

## Tasks

- T1: Write `ARCHITECTURE.md` with layers, dependency rules, invariants, glossary, security boundaries and roadmap. Route: inline. Status: done.
- T2: Extract pure level navigation into `src/lib/domain/navigation.js` with unit tests and a domain boundary test; use it in `NextLevelButton`, `PrevLevelButton` and the level routes. Route: inline. Status: done.
- T3: Extract pure Markdown and question parsers from `tools/module.js` and `tools/convert.js` into `tools/lib/` with unit tests; keep CLIs thin. Route: inline. Status: done.
- T4: Centralize module/page loading in `src/lib/services/`; extract pure search filtering from `Search.svelte`. Route: inline. Status: done.
- T5: Generate a per-module manifest for `svelte.config.js` to replace regex + `Function` parsing. Route: inline. Status: done.
- T6: Move quiz scoring/timer/selection logic out of Svelte templates into pure functions. Route: inline. Status: done.
- T7: Generator output hygiene (used imports only, shared styles, formatted output) and remove ESLint overrides. Route: inline. Status: done.
- T8: Replace regex sanitizer with `sanitize-html` allowlist and regression tests for bypass cases. Route: inline. Status: done.
- T9: Extract renderers/templates from `tools/module.js` and `tools/convert.js` into `tools/lib/`. Route: inline. Status: done.

## Log

- L1: User request: "ok pues empieza la refactorización, ten en cuenta usar skills como @ub-mode @unslop-anything @humanizer y propón una arquitectura que sea mantenible y modular para el futuro"
- L2: User addition: "Y la seguridad con @security-audit"
- L3: T2 evidence. RED: new navigation tests failed on missing module and boundary test found zero domain modules. GREEN: `src/lib/domain/navigation.js` added, 16 navigation tests + 2 boundary tests pass, full suite 36/36, `pnpm lint` and `pnpm build` green. `.opencode/` excluded from lint, format, git and vitest because the local security-audit skill ships its own `.test.cjs` files.
- L4: Security probe (guidance mode) against `src/lib/utils/sanitize.js`: `<img src=x onerror=alert(1)>`, `<a href="javascript:alert(1)">x</a>`, `<iframe src="https://evil.test"></iframe>` and `<svg onload=alert(1)>` pass through unchanged; only `<script>...</script>` and quoted `onerror="..."` are removed. T8 is confirmed as a needed fix.
- L5: T8 evidence. RED: sanitize tests failed on missing `src/lib/services/sanitize.js`. GREEN: allowlist sanitizer with `sanitize-html` added, 9 security tests pass, imports updated in 9 components/routes, old regex sanitizer removed. Full suite 45/45, `pnpm lint` and `pnpm build` green (sanitize-html bundles in the static build).
- L6: T3 evidence. RED: new `tools/lib` tests failed on missing modules. GREEN: `tools/lib/markdown.js` and `tools/lib/questions.js` extracted with 16 unit tests; CLIs import them; test sandbox copies `tools/lib`. Full suite 61/61, `pnpm lint` green.
- L7: T4 evidence. RED: search and module-loader tests failed on missing `src/lib/domain/search.js` and `src/lib/services/modules.js`. GREEN: `loadModule`, `loadPageComponent`, `hasModule`, `hasPageComponent`, `listModuleNames` and `loadSearchIndex` centralize all dynamic imports and `import.meta.glob` maps; `Search.svelte` uses `searchModules` from the domain layer. 12 new tests, full suite 73/73, `pnpm lint` and `pnpm build` green.
- L8: T5 evidence. Added `tools/lib/manifest.js` with 5 tests; `tools/module.js` and `tools/convert.js` write `levels.meta.json` and `questions.meta.json`; migrated the 5 existing modules; `svelte.config.js` reads metadata with `JSON.parse` instead of regex + `Function`, and now globs module directories with a trailing slash to drop the bogus `/module.js` prerender entries. Full suite 80/80, `pnpm lint` and `pnpm build` green.
- L9: T9 evidence. RED: renderer and template tests failed on missing modules. GREEN: `tools/lib/markdown-renderer.js` (code, link and message rendering plus `configureMarked`) and `tools/lib/templates.js` (page, index, levels, questions, prerender and main module files) extracted with 15 unit tests. `tools/module.js` drops from 430 to about 175 lines; `tools/convert.js` uses the shared renderers. Full suite 95/95, `pnpm lint` green.
- L10: T6 evidence. RED: quiz tests failed on missing `src/lib/domain/quiz.js`. GREEN: `isChooseAnswerSolved`, `prepareChooseAnswers`, `applyAnswerSelection`, `countCheckedAnswers`, `countCorrectAnswers`, `tickCountdown`, `selectQuestionsByIds`, `pickRandomQuestions`, `withRealIds`, `toggleQuestionSelection` and `formatQuestionPreview` extracted with 22 tests; `Choose.svelte`, `Test.svelte` and the test routes delegate to them. Full suite 117/117, `pnpm lint` and `pnpm build` green.
- L11: T7 evidence. Templates now import only used components and emit only matching scoped CSS selectors (`detectUsedStyles`); FillCode renders `after` content outside `<style>` and imports Message only when used; generated files and metadata are formatted with Prettier (two passes for stable Svelte layout); thin spaces become `&#8201;`; all docs modules regenerated. ESLint overrides for `src/modules/**/*.svelte` removed. Regeneration is idempotent (0 changed files), full suite 125/125, `pnpm lint` and `pnpm build` green.
