# Exercise 18.1: Strict Mode Migration

## Goal

The project compiles with `strict` turned off, so the compiler misses `undefined` values, untyped parameters and uninitialized fields. Turn the strict flags on and fix every error that shows up in `src/index.ts`.

## Task

1. In `tsconfig.json`, set `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `noImplicitOverride` to `true`.
2. Fix the errors in `src/index.ts`:
   - `formatUserName(user)` takes a `User`;
   - `getUserById(users, id)` returns the user's name or `'Unknown'` when there is no such user; its return type is `string`;
   - `getFirstElement(items)` returns `string | undefined` (`undefined` for an empty array);
   - `new ApiClient(baseUrl)` gets its base URL through the constructor;
   - `PrefixLogger.log` is marked as an override;
   - `createConfig(port)` returns an object without a `debug` key.

## Constraints

- no `any`, no `!`, no `@ts-ignore`
- don't change `User`, `AppConfig` or the tests

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
