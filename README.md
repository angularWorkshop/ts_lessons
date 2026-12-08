# Exercise 20.1: Type tests for utility types

## Goal

`src/index.ts` has three helper types that look right but give the wrong result. The type tests in `tests/types/index.test.ts` describe the correct result. Fix the types until the compiler accepts every test.

## Task

1. `AsyncValue<T>` unwraps any number of nested `Promise` layers: `AsyncValue<Promise<Promise<ApiUser>>>` is `ApiUser`; a type that is not a promise stays as it is.
2. `Mutable<T>` removes `readonly` from the top-level fields only: nested objects and arrays keep theirs.
3. `UpdatePayload<T, ProtectedKeys>` is a patch: all fields of `T` are optional, and the keys in `ProtectedKeys` are removed entirely (not turned into `never`).

## Constraints

- don't change the runtime functions, the interfaces or the tests
- no `any`
- Vitest is green from the start; watch the `TYPE ERRORS` block

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
