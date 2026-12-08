# Exercise 11.2: Function Return Type

## Task

Write your own versions of the built-in `ReturnType` and `Parameters` with a conditional type and `infer`.

1. `MyReturnType<typeof formatUser>` is `string`, `MyReturnType<typeof sumPrices>` is `number`, `MyReturnType<() => void>` is `void`.
2. `MyParameters<typeof formatUser>` is `[string, number]`, `MyParameters<typeof sumPrices>` is `number[]`, `MyParameters<() => void>` is `[]`.
3. `MyReturnType<string>` and `MyParameters<number>` must not compile: both accept only function types.

`formatUser` and `sumPrices` already work, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
