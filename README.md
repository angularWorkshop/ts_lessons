# Exercise 6.1: Overloaded add

This branch contains the completed solution.

## Task

In `src/index.ts`:

1. Give `add` two overloads: `add(first: number, second: number): number` and `add(first: string, second: string): string`. Numbers are added (`add(2, 3)` → `5`), strings are joined (`add('Type', 'Script')` → `'TypeScript'`, `add('1', '2')` → `'12'`).
2. `sumAll(...values: number[]): number` returns the sum of all arguments: `sumAll(2, 3, 5)` → `10`, `sumAll(7)` → `7`, `sumAll()` → `0`.

## Rules

- `add(1, 'a')` and `add('a', 1)` must not compile.
- `sumAll(1, '2')` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
