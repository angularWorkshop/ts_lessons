# Exercise 17.2: Global Type Augmentation

## Goal

`src/index.ts` adds `unique()` to every array and puts an `ENV` object on `globalThis`. The code runs, but the compiler doesn't know about either. Describe them in `src/globals.d.ts`.

## Task

1. In the `declare global` block of `src/globals.d.ts`, add the method `unique()` to the built-in `Array<T>` interface. It returns an array of the same element type, `T[]`.
2. In the same block, declare the global variable `ENV` of type `AppEnv` from `src/types.ts`.

## Constraints

- only modify `src/globals.d.ts`; don't touch `src/index.ts` or `src/types.ts`
- no `any`
- built-in array methods keep their types
- `ENV.mode = 'staging'` and `const nums: number[] = ['a', 'b'].unique()` must not compile

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
