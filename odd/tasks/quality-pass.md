# Quality pass

Objective: apply the next improvement batch: bugfixes, tests, CI, small refactors and usability improvements.
Branch: `chore/quality-pass`. Checks: `pnpm lint`, `pnpm test`, `pnpm build`.

## Specs

- S1: Clear the quiz timer on component destroy and scope button blocking to each component root instead of the whole document.
- S2: Extract shared Prism helpers (`waitForPrism`, indentation, highlighting) with unit tests.
- S3: Remove template side effects (`voidFunction` assignments) in navigation buttons and `Test.svelte`.
- S4: Make `Gap.svelte` use component state for gap values and button disable instead of direct DOM queries.
- S5: Load search modules lazily and add keyboard navigation (arrows + Enter selection).
- S6: Add accessible state to the mobile menu button and close it with Escape/outside click.
- S7: Add regression tests for module integrity, documentation links, tool idempotency and sanitizer cases.
- S8: Add CI workflow running lint, tests, build and generated-docs check.
- S9: Add a content check command and test for docs/module integrity.
- S10: Keep hand-made UI identity and preserve existing behaviour.

## Log

- L1: User request: "Adelante, aplica todas las mejoras que comentas"
- L2: Deferred as separate efforts: major Svelte/Vite/ESLint upgrade, PWA/offline, localStorage progress feature, Playwright E2E. These need design or migration decisions beyond this quality pass.
- L3: Applied: timer cleanup on destroy, scoped button blocking in Test/Choose/Gap, state-driven Gap values/buttons, Prism service with tests, voidFunction removed from Next/Prev/Test, lazy search index plus arrow/Enter keyboard navigation, accessible mobile menu state and Escape/outside close, module integrity tests, docs link/image checks, tool idempotency tests, sanitizer extra cases, component tests (`controls`, `Gap`, `Search`), content-check CLI, CI workflow, vitest Svelte browser runtime alias.
- L4: Verification: `pnpm lint`, `pnpm test` (156/156 across 19 files), `pnpm run check:content` and `pnpm build` green.
- L5: Card image dimensions were not forced because the source card images have different aspect ratios (`codibg.webp` 640x530, `install_doc.webp` 1523x762); fixed attributes would distort them.
