# Exercise 23.1: Result type

## Goal

Handle errors as values: `Result<T, E>` holds either a success value or an error, and the type says which.

## Task

1. In `src/index.ts`, implement `map`, `mapErr` and `match` inside `ok(value)` and `err(error)`.
2. `map` runs its callback only on an `ok` result, `mapErr` only on an `err` result; the other branch passes through unchanged.
3. `match` calls the `ok` or the `err` handler and returns what it returned.
4. `parseJsonResult` returns `err('Invalid JSON')` for broken JSON instead of throwing.
5. `getUserNameUppercase` stays as it is: no `try/catch`, the error goes through the chain.

## Constraints

- no `any`
- the types in `src/index.ts` stay as they are

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
