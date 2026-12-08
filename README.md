# Exercise 5.3: Index signatures

This branch contains the completed solution.

## Task

In `src/index.ts`:

1. `TranslationDictionary` has the required `defaultLocale: string` and `fallbackMessage: string`, and any other key with a `string` value (`[key: string]: string`). Numbers are not allowed.
2. `getTranslation(dictionary: TranslationDictionary, key: string): string` returns `dictionary[key]`; if there is no such key, it returns that dictionary's `fallbackMessage`.

Examples with `messages`: `'welcome'` → `'Welcome'`, `'unknown'` → `'Missing translation'`. An empty translation `''` is returned as is.

## Rules

- A dictionary with `itemsPerPage: 20` (a number) must not compile.
- A dictionary without `fallbackMessage` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
