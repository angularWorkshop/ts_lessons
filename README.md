# Exercise 21.2: Branded currencies

## Goal

`EUR`, `USD` and `RUB` are all `number`, so the compiler lets you add euros to dollars. Make `Brand<T, Tag>` produce a type that keeps the currencies apart.

## Task

1. Change `Brand<T, Tag>` in `src/index.ts` so that `Brand<number, 'EUR'>`, `Brand<number, 'USD'>` and `Brand<number, 'RUB'>` are different types.
2. A branded amount is still usable as a `number`, and at runtime it is a plain number.

## Rules

- these must not compile: assigning `USD` to `EUR`, a plain number to `USD`, `fifteenUsd + fifteenUsd` to `USD`; `addUsd(tenEur, fifteenUsd)`, `addUsd(fifteenUsd, ninetyRub)`, `convertEurToUsd(fifteenUsd, 1.1)`, `formatMoney(15, 'USD')`
- `const amount: number = fifteenUsd` compiles
- only `Brand` changes; the factories and functions stay as they are
- no `any`
- Vitest is green from the start; watch the `TYPE ERRORS` block

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
