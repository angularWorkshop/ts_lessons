# Topic 2.1 — Create a Project tsconfig

This branch contains the completed solution.

## Task

The code in `src/index.ts` already works. Your job is the root `tsconfig.json`:

1. `"strict": true`
2. `"noUncheckedIndexedAccess": true`
3. `"rootDir": "./src"`
4. `"outDir": "./dist"`
5. `"include": ["src/**/*.ts"]` — only the source files, no tests

Compiling the project with this config must produce `dist/index.js` (not `dist/src/index.js`) and nothing from `tests/`. `tsconfig.vitest.json` is for the tests: leave it as is. Don't change `src/index.ts` or the tests.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
