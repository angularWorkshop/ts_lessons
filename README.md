# Exercise 9.1: Composable types

## Task

In `src/index.ts`:

1. `Timestamped` has `createdAt: Date` and `updatedAt: Date`.
2. `Identifiable` has `id: string`.
3. `Auditable` has `createdBy: string` and `updatedBy: string`.
4. `Entity` is the intersection `Timestamped & Identifiable & Auditable`: all five fields.
5. `createEntity(input)` returns an `Entity` with the same `id`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy` it was given.

## Rules

- An `Entity` is accepted wherever a `Timestamped`, an `Identifiable` or an `Auditable` is expected.
- An object without `updatedBy` or without `id` is not an `Entity`.
- No `any`, no `as`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
