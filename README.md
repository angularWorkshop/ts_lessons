# Topic 1.1 — First Typed Greeting

This branch contains the completed solution.

## Task

Finish the two functions in `src/index.ts`:

1. `greet(name: string): string` returns `Hello, <name>!`, for example `greet('Max')` → `'Hello, Max!'`. The name is used exactly as given.
2. `greetAll(names: readonly string[]): string[]` returns one greeting per name, in the same order. An empty list gives `[]`, and the input array is not changed.

## Rules

- `greet(42)` and `greetAll(['Max', 7])` must not compile.
- `greetAll` accepts a `readonly string[]`.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
