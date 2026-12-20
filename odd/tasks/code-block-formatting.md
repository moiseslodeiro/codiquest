# Code block formatting fix

Objective: preserve raw code indentation and line breaks inside generated `<Code>` and `<File>` blocks.
Branch: `fix/ui-review`.

## Specs

- S1: Prettier must not reflow or indent the text inside generated `<Code>` and `<File>` components.
- S2: `tools/module.js` output and regenerated docs must keep the original code lines.
- S3: Add a regression test and keep lint, tests and build green.

## Log

- L1: User report: "tocaste algo del bloque code? esa identación deberia estar al principio sin espacios".
- L2: Root cause: the Prettier pass added to generated Svelte files reformatted the raw text inside `<File>` and `<Code>`, merging lines and leaving the first line without the indentation of the rest.
- L3: Fix: `tools/lib/format.js` inserts `<!-- prettier-ignore -->` before `<Code>` and `<File>` blocks before formatting. Added `tools/lib/__tests__/format.test.js`. Regenerated docs with `pnpm run build:doc`. Browser check shows `export const moduleInfo = {` at column 0 with the following lines keeping their 2-space indentation. Tests 132/132, lint and build green.
