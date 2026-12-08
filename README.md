# Topic 29.1: Publish a Mini TypeScript Library

A small utility library is ready in `src/index.ts`: `Brand` and `createBrand`, the `Result` type with `ok`, `err`, `isOk`, `isErr`, `mapResult`, `withDefault`, and the recursive `DeepReadonly`. The build script (`tsup`) already produces ESM, CommonJS and declarations into `dist/`. What is not ready is the package manifest.

## Task

In `package.json`:

1. `exports["."]` gives `types`, `import` and `require`: `./dist/index.d.ts`, `./dist/index.js`, `./dist/index.cjs`. They match `types`, `module` and `main`.
2. `files` publishes `dist/index.js`, `dist/index.cjs`, `dist/index.d.ts`, `dist/index.d.cts` (a folder entry that covers them is fine) and never `src` or `tests`.
3. A `prepack` script runs `npm run check` first and `npm run build` second, joined with `&&`.

Don't change `src/index.ts`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
