# Exercise 22.1: DeepReadonly

## Goal

`DeepReadonly<T>` in `src/index.ts` is just `Readonly<T>`: it protects only the top-level fields. Nested objects, arrays and the objects inside them can still be changed. Make it recursive.

## Task

Rewrite `DeepReadonly<T>` so that:

1. every field at every level is `readonly`;
2. arrays become `ReadonlyArray` (no `push`), and their items are deeply readonly too;
3. functions stay as they are and can still be called;
4. primitives (`string`, `number`, `boolean`) stay as they are.

## Rules

- `DeepReadonly<number[]>` is `readonly number[]`, `DeepReadonly<string>` is `string`
- don't change `FeatureConfig`, `asDeepReadonly`, `buildFeatureConfig` or the tests
- no `any`
- Vitest is green from the start; watch the `TYPE ERRORS` block

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
