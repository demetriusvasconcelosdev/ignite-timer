# Ignite Timer

Time focused work sessions and review completed or interrupted cycles.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

The timer uses an absolute deadline and survives reloads.

## Project structure

`src/domain/cycles.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`.

## Verification

Run `npm test` and `npm run build` with Node 24 or newer.
