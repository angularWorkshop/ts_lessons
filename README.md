# Exercise 8.1: API response guards

## Task

In `src/index.ts`, `ApiResponse` is the union `SuccessResponse | ErrorResponse`. Keep it as is.

1. `isSuccess(response: ApiResponse): response is SuccessResponse` returns `true` for `status: 'success'` and `false` for `status: 'error'`. Its result type must be a type predicate, so that `if (isSuccess(response))` narrows `response` to `SuccessResponse`, and the `else` branch to `ErrorResponse`.
2. `getResponseSummary(response: ApiResponse): string` uses `isSuccess`:
   - success: `'Loaded <number of items in data> users'`, e.g. `'Loaded 2 users'`, `'Loaded 0 users'` for an empty `data`;
   - error: `'Error: <error>'`, e.g. `'Error: Unauthorized'`.

## Rules

- Reading `response.error` inside the success branch must not compile.
- No `any`, no `as`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
