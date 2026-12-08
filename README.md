# Exercise 24.1: `@Log` and `@Memoize`

## Goal

Write two method decorators: one logs calls with their arguments, the other caches results per object.

## Task

1. In `src/index.ts`, finish `@Log()`: every call of `formatInvoice` adds `formatInvoice(<args>)` to `service.logs`, each argument passed through `serializeArg` and joined with `", "`.
2. Implement `@Memoize()`: a repeated `convertTotal` call with the same arguments on the same object returns the saved result without running the method.
3. Each `PricingService` instance has its own cache.
4. Keep the method signatures: decorated methods take and return the same types.

## Constraints

- no `any`
- do not change `PricingService` and the tests

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
