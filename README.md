# Exercise 6.2: Callback typing

This branch contains the completed solution.

## Task

The helpers in `src/index.ts` already work at runtime; your job is the types. The tests pass from the start: watch the `TYPE ERRORS` block.

1. `Predicate<T>` is a function type `(value: T) => boolean`.
2. `mapValues<T, U>(items: readonly T[], transform: (value: T, index: number) => U): U[]` — the callback gets the element and its index.
3. `filterValues<T>(items: readonly T[], predicate: Predicate<T>): T[]`.

## Rules

- Callback parameters are inferred from the array: `mapValues(['a', 'bb'], (value) => value.length)` is `number[]`.
- Readonly arrays are accepted.
- A callback with the wrong parameter type, a predicate that returns a string, and `Predicate<string>` with a number parameter must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
