# Topic 1.2 — Type Legacy JS Helpers
This branch contains the completed solution.

## Task

`src/index.ts` holds three helpers written as plain JavaScript. They already work; your job is the types. The `User` type (`name: string`, `age: number`) is already declared in the file.

- `sumPrices(prices: readonly number[]): number` — the sum of the prices, `0` for an empty list.
- `formatUser(user: User): string` — `'Max (28)'` for `{ name: 'Max', age: 28 }`.
- `isAdult(age: number): boolean` — `true` from 18.

## Rules

- `sumPrices(['10', '20'])`, `formatUser({ name: 'Max' })` and `isAdult('18')` must not compile.
- `sumPrices` accepts a `readonly number[]`.
- Runtime behavior stays the same. No `any`.

The tests already pass at the start: the task is checked by the compiler, watch the `TYPE ERRORS` block.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
