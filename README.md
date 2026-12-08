# Exercise 22.2: DeepPick

## Goal

`getDeepValue(state, 'user.profile.address.city')` reads a nested value by a dot-separated path. Right now any string is accepted as a path, and the result type is the whole state. Make the compiler check the path and know the result type.

## Task

1. `Paths<T>` is the union of every valid path in `T`: top-level keys, keys of nested objects joined with `.`, at any depth. Paths to nested objects (`'user.stats'`) count too.
2. `DeepPick<T, Path>` is the type at that path: `DeepPick<AcademyState, 'user.profile.address.city'>` is `string`, `DeepPick<AcademyState, 'user.stats'>` is `{ completedLessons: number }`, an unknown path gives `never`.

## Rules

- these must not compile as `Paths<AcademyState>`: `'user.profile.country'`, `'user.profile.name.first'`, `'user.'`; and `getDeepValue(state, 'featureFlags.editor.theme')`
- `getDeepValue(state, 'user.stats.completedLessons')` has the type `number`
- don't change `AcademyState`, `buildAcademyState`, `getDeepValue` or the tests
- no `any`
- Vitest is green from the start; watch the `TYPE ERRORS` block

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
