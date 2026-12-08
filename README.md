# Exercise 10.1: Generic Stack

## Task

`src/index.ts` has a working `Stack<T>` class, but it stores and returns `unknown`, so the type parameter does nothing.

1. Make `push`, `pop` and `peek` use `T`: `push(item: T): number`, `pop(): T | undefined`, `peek(): T | undefined`.
2. Export `numberStack` as a `Stack<number>` and `stringStack` as a `Stack<string>`.
3. `stringStack.push(42)` and `numberStack.push('42')` must not compile.

The runtime already works, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
