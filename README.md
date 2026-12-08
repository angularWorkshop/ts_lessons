# Exercise 25.2: typed environment with Zod

## Goal

Turn raw environment variables (all strings) into a checked, typed config object.

## Task

1. In `src/index.ts`, change `envSchema` so that its output matches `AppEnv`:
   - `DATABASE_URL` must be a URL;
   - `PORT` becomes a positive integer number (`'3000'` → `3000`);
   - `NODE_ENV` is one of `'development'`, `'test'`, `'production'`;
   - `ENABLE_CACHE` accepts only `'true'` or `'false'` and becomes a boolean.
2. `parseEnv(source)` returns `envSchema.parse(source)` without casts; invalid input throws a `ZodError`.
3. `createEnv(source)` returns the same object as `parseEnv`.

## Constraints

- no `any`, no `as`
- do not change `AppEnv` and `EnvSource`

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
