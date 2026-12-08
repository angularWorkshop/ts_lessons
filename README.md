# Exercise 10.2: Generic Repository

## Task

`src/index.ts` has a `Repository<T, ID>` interface and an `InMemoryRepository<T, ID>` class. Entities are not required to have an id, so `save` stores them under a random key and nothing can be found again.

1. Constrain `T` so that every entity has an `id` of type `ID`, and store entities under that `id`.
2. `getById(id: ID)` returns `T | undefined` (`undefined` for an unknown id).
3. `delete(id: ID)` returns `true` if something was deleted and `false` otherwise.
4. `update(entity)` replaces the entity with the same `id`.
5. `new InMemoryRepository<{ name: string }, string>()` and `new InMemoryRepository<Product, string>()` must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
