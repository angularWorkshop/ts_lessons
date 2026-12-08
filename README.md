# Exercise 13.2: Types from functions

## Task

The functions already work. Replace the hand-written types with types derived from the functions:

1. `Session` comes from `buildSession` with `ReturnType`: `{ userId: string; role: 'student' | 'mentor'; createdAt: Date }`.
2. The `args` parameter of `logAction` comes from `runAction` with `Parameters`.
3. `CourseMeta` is what `fetchCourseMeta` resolves with: `{ title: string; lessons: number }`, built with `Awaited` and `ReturnType`.
4. A `Session` with `role: 'admin'` or a string `createdAt`, and `logAction(['publish'])`, must not compile.

Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
