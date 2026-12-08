# Topic 3.2 — never and void

This branch contains the completed solution.

## Task

Fix the two functions in `src/index.ts`:

1. `throwError(message: string): never` throws `new Error(message)` and never returns, even for an empty message.
2. `logMessage(message: string): void` prints the message with `console.log` once and returns nothing (`undefined` at runtime).

## Rules

- `const saved: string = logMessage('Saved')` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
