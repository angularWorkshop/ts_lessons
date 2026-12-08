# Exercise 11.1: UnwrapPromise

## Task

1. Write `UnwrapPromise<T>` with a conditional type and `infer`: `UnwrapPromise<Promise<string>>` is `string`, `UnwrapPromise<Promise<Promise<number>>>` is `number`, `UnwrapPromise<boolean>` is `boolean`, `UnwrapPromise<string | Promise<number>>` is `string | number`.
2. Change the return type of `resolveValue<T>(value: T)` to `Promise<UnwrapPromise<T>>`.

The runtime already works, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
