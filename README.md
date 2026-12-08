# Exercise 17.1: Typing a JS Library

## Goal

`src/math-utils.js` is a plain JavaScript library. Its declaration file `src/math-utils.d.ts` describes every parameter and result as `any`, so the compiler checks nothing. Make the declarations honest.

## Task

1. Read `src/math-utils.js`: what each function takes and returns.
2. In `src/math-utils.d.ts`, replace every `any` with a concrete type: `add`, `multiply`, `clamp` take and return numbers, `range` returns `number[]` and has an optional numeric `step`, `createStats` takes `number[]` and returns `Stats`.
3. Give `Stats` the fields `min`, `max`, `mean`, `count`, all `number`, instead of the index signature.

## Constraints

- do not modify `src/math-utils.js` or `src/index.ts`
- no `any` in the declarations
- `add('2', 3)`, `range(0, 10, '2')`, `createStats(['1', '2'])` and a `Stats` object without `count` must not compile

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
