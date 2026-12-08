# Exercise 14.1: Manual Utility Types

## Task

Write your own mapped types in `src/index.ts`:

1. `MyPartial<T>` — every field optional (same as `Partial<T>`).
2. `MyRequired<T>` — every field required (same as `Required<T>`), so `MyRequired<Profile>` needs `nickname`.
3. `MyReadonly<T>` — every field `readonly` (same as `Readonly<T>`).
4. `Nullable<T>` — every field also accepts `null`.
5. `DeepPartial<T>` — every field optional at every level; arrays stay as they are.

There is no runtime code in this exercise: only the compiler checks it. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
