# Exercise 25.1: API response validation with Zod

## Goal

Check an API response at runtime with a Zod schema and use the type inferred from it.

## Task

1. In `src/index.ts`, make `userApiResponseSchema` reject an `email` that is not an email address.
2. `validateUserApiResponse(input: unknown)` returns the `safeParse` result: `success: true` with `data`, or `success: false` with `error.issues`.
3. `getUserWelcomeLabel(input: unknown)` returns `'<displayName> (<role>)'` for valid data and `null` for anything else, without throwing.

## Constraints

- no `any`, no `as` to skip the check
- the input stays `unknown`

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
