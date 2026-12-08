# Exercise 12.1: CRUD DTO pattern

## Task

1. `CreateUserDto` is `User` without `id` and `createdAt`: `{ name: string; email: string }`. Build it with `Omit`.
2. `UpdateUserDto` is `CreateUserDto` with every field optional. Build it with `Partial`.
3. `createUser(input)` returns a full `User`: `id` is `user:<email>`, `createdAt` is a new `Date`.
4. `updateUser(user, patch)` returns a new user with only the given fields changed; `id` and `createdAt` stay the same.
5. A create DTO with `id` or `createdAt`, a create DTO without `email`, and a patch with `id` must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
