# Exercise 16.1: Config with satisfies

## Task

`appConfig` is annotated as `AppConfig`, so its values are widened: `appConfig.theme` is `Theme`, not `'dark'`.

1. Remove the annotation and declare the object with `as const satisfies AppConfig`.
2. `appConfig` keeps literal values: `theme` is `'dark'`, `apiUrl` is `'https://api.edutec.work'`, `retryCount` is `3`, all `readonly`.
3. `appConfig` can still be assigned to an `AppConfig` variable.
4. Assigning `appConfig.theme` to a `'light'` variable and writing `appConfig.retryCount = 5` must not compile.

The runtime values don't change, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
