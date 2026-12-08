# Topic 4.2 — Status Enum

This branch contains the completed solution.

## Task

In `src/index.ts` a status is any string. Make it a fixed set:

1. Export a string enum `Status` with `Active = 'active'`, `Inactive = 'inactive'`, `Pending = 'pending'`.
2. `UserRecord.status` has the type `Status`; the `users` data uses the enum members.
3. `filterUsersByStatus(list: readonly UserRecord[], status: Status): UserRecord[]` returns the users with that status, `[]` if there are none.

## Rules

- `filterUsersByStatus(users, 'active')` must not compile: pass `Status.Active`.
- A record with `status: 'active'` (a plain string) must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
