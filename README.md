# Exercise 24.2: `@Validate`

## Goal

Describe validation rules with property decorators and check an object against them.

## Task

1. In `src/index.ts`, make `@MinLength(n)` store the rule `{ type: 'minLength', value: n }` for its property, next to the rules from `@Required`.
2. Make `validate(instance)` check that rule too: a string shorter than `n` gives `<property> must be at least <n> characters`.
3. Errors go in the order of the properties and their rules; a field with both `@Required` and `@MinLength` can produce both errors.

## Constraints

- rules are stored outside the instance, keyed by the class prototype
- no `any`

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
