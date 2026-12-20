# UI review fixes

Objective: apply the prioritized improvements from the unslop-anything review without changing the handmade visual identity.
Branch: `fix/ui-review`. Delivery: local commits on the branch, push/PR owned by the user.
Checks: `pnpm test`, `pnpm lint`, `pnpm build`.

## Specs

- S1: Fix the broken quiz configurator for `/docs/test`: `src/modules/docs.js` must export `questions` and the test routes must tolerate modules without questions.
- S2: Search inputs need accessible names; modal close button needs `aria-label="Cerrar búsqueda"`; modal height adapts to content with a max height.
- S3: Search matches module name and page slug in addition to title and labels.
- S4: Header notice is compact on mobile; level and test pages expose an `h1`.
- S5: Breadcrumb links, footer X link and mobile menu use proper targets and controls (min 24px hit area, `<button>`).
- S6: Replace the placeholder "Hello world!" heading with Spanish product copy.
- S7: Keep the handmade identity: Codi mascot, synthwave header, custom components and Spanish tone.

## Tasks

- T1: Add search matching tests for module name and page slug; update `src/lib/domain/search.js`. Status: done.
- T2: Fix `docs.js` questions export and guard test routes. Status: done.
- T3: Search accessibility and modal layout. Status: done.
- T4: Compact HeaderMessage, add h1s, enlarge targets, fix mobile menu button, change home heading. Status: done.
- T5: Verify with tests, lint, build and browser probes. Status: done.
- T6: Replace `sanitize-html` with a browser-native DOMParser allowlist and remove the unused dependency. Status: done.

## Log

- L1: User request: "ok planifica y aplica las mejoras"
- L2: Plan based on `.unslop-anything/visits/2026-12-20-1134-home-level-test.md`.
- L3: Verification. `pnpm test` 128/128, `pnpm lint` and `pnpm build` green. Browser probes on the running app: `/docs/test` shows content, `h1=1`, `spinners=0`; search modal `noName=[]`, close button labeled "Cerrar búsqueda", query "docs" returns results; home banner height 78px on mobile; home `h1` is "Aprende con Codi"; home probe small targets `[]`.
- L4: T6 evidence. RED: new sanitizer tests failed on `<img src="x" />` formatting and new URL cases. GREEN: `src/lib/services/sanitize.js` uses DOMParser with tag, attribute and URL-scheme allowlists; 12 tests pass; `sanitize-html` removed from dependencies. Full suite 131/131, `pnpm lint` and `pnpm build` green.
