# Exercise 5.1: User model

This branch contains the completed solution.

## Task

Finish the types and the function in `src/index.ts`:

1. `interface User`: `id: number`, `name: string`, optional `email?: string`.
2. `interface Admin extends User` with `readonly permissions: readonly string[]`.
3. `adminUser: Admin` = `{ id: 100, name: 'Course Admin', permissions: ['manage-users', 'publish-course'] }`.
4. `printUser(user: User): string` returns `'<name> <<email>>'`: `'Max <max@example.com>'`, or `'Anna <no email>'` when there is no email.

## Rules

- `adminUser.permissions.push(...)` and `adminUser.permissions = []` must not compile.
- `printUser({ id: 3 })` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
