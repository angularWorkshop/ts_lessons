# Exercise 19.1: ESLint Setup for a TS Project

## Goal

`eslint.config.mjs` exports an empty config, so ESLint checks nothing. `src/index.ts` has six problems that `tsc` doesn't report. Configure typescript-eslint and fix the code until ESLint finds no problems in `src/`.

## Task

1. In `eslint.config.mjs`, build the config with `tseslint.config(...)` from `typescript-eslint`: the `recommendedTypeChecked` rule set, `languageOptions.parserOptions.projectService: true`, and these rules as `'error'`: `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-floating-promises`, `@typescript-eslint/no-unused-vars`, `@typescript-eslint/consistent-type-imports`, `@typescript-eslint/no-non-null-assertion`. Ignore `dist/`, `node_modules/`, `tests/` and `vitest.config.ts`.
2. Fix every problem ESLint reports in `src/index.ts`.

## Rules

- `parseJson` returns `unknown`
- `getLength(undefined)` returns `0`
- don't disable rules and don't use `eslint-disable` comments

The lint check runs inside the tests (`tests/unit/lint.test.ts`) and takes a few seconds.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
