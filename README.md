# Exercise 21.1: Branded entity IDs

## Goal

User, order and product ids are all strings, so the compiler lets you pass an order id where a user id is expected. Make `Brand<T, Tag>` produce a type that keeps the ids apart.

## Task

1. Change `Brand<T, Tag>` in `src/index.ts` so that `Brand<string, 'UserId'>`, `Brand<string, 'OrderId'>` and `Brand<string, 'ProductId'>` are different types.
2. A branded id is still usable as a `string`, and at runtime it is a plain string.

## Rules

- these must not compile: assigning an `OrderId` to a `UserId`, a `ProductId` to an `OrderId`, a plain string literal to a `UserId`; `assignOrderToUser(orderId, userId)`, `reserveProduct(userId, productId)`, `createOrderRecord(orderId, 100)`
- `const text: string = userId` compiles
- only `Brand` changes; the factory functions and the rest of the file stay as they are
- no `any`
- Vitest is green from the start; watch the `TYPE ERRORS` block

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
