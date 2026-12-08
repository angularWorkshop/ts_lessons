# Topic 4.1 — Arrays and Tuples

This branch contains the completed solution.

## Task

Finish `src/index.ts`.

1. Type the exported `users` array as a readonly array of users. A user has `id: number` and `name: string`.
2. Implement `getPrimaryContact(list: readonly User[]): [boolean, string]`:
   - for a non-empty list → `[true, <name of the first user>]`, e.g. `[true, 'Max']`;
   - for an empty list → `[false, 'No users']`.

## Rules

- `users.push(...)` must not compile.
- `getPrimaryContact([{ id: 1 }])` must not compile.
- The result is a tuple of exactly two elements: reading index `2` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
