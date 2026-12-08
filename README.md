# Exercise 7.1: BankAccount

This branch contains the completed solution.

## Task

Finish the `BankAccount` class in `src/index.ts`:

1. `constructor(id: string, initialBalance = 0)`; `id` is `public readonly`.
2. The balance is `private`: outside code reads it only through `getBalance(): number`.
3. `deposit(amount: number): number` and `withdraw(amount: number): number` return the new balance.
4. `withdraw` throws `Error('Insufficient funds')` when the amount is bigger than the balance; the balance does not change then. Withdrawing exactly the whole balance is allowed.
5. `static createdCount` counts every created account.

## Rules

- `account.balance` (read or write) and `account.id = '...'` must not compile.
- `createdCount` is static: `account.createdCount` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
