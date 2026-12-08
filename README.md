# Exercise 5.2: type vs interface

This branch contains the completed solution.

## Task

In `src/index.ts`:

1. `ApiResponse` is a `type` union of three states: `{ status: 'success'; data: readonly string[] }`, `{ status: 'error'; error: string }`, `{ status: 'loading' }`.
2. `AppConfig` is an `interface` with `apiBaseUrl: string`, `retryCount: number` and `features: { darkMode: boolean; analytics: boolean }`. The type tests add a field to it through declaration merging, which only works for an interface.
3. `defaultConfig` = `{ apiBaseUrl: '/api', retryCount: 3, features: { darkMode: true, analytics: false } }`.
4. `getResponseMessage(response: ApiResponse): string` returns `'Loaded <n> items'` (`'Loaded 0 items'` for empty data), `'Error: <error>'` or `'Loading...'`.
5. `selectionReason` records your choice: `apiResponse: 'type'`, `appConfig: 'interface'` (keep `as const`).

## Rules

- `getResponseMessage({ status: 'success' })` (no data) and `getResponseMessage({ status: 'done' })` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
