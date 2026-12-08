# Topic 28.1: TypeScript Monorepo

A small TypeScript monorepo for an analytics dashboard:

- `@app/shared` — shared domain types and formatting helpers
- `@app/core` — dashboard assembly on top of `@app/shared`
- `@app/web` — presentation layer on top of `@app/core` and `@app/shared`

The code of all packages is ready; the root `src/index.ts` re-exports the public API. Building the workspace with `tsc -b` fails because the project references are incomplete.

## Task

1. In `packages/core/tsconfig.json`, add a reference to `../shared`.
2. In `packages/web/tsconfig.json`, add references to `../core` and `../shared`.
3. `packages/shared/tsconfig.json` stays without references: the graph goes one way, `shared → core → web`.
4. `tsc -b tsconfig.json` builds every project without errors (a test runs it).

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
