# Exercise 14.2: Getter types

## Task

1. `GetterTypes<T>` renames every key `K` to `get` + `K` with a capital first letter, and its value is a function with no parameters that returns `T[K]`. Use a mapped type with `as`, a template literal type and `Capitalize`.
2. `GetterTypes<ServiceState>` is `{ getUser: () => string; getCourse: () => string; getIsOnline: () => boolean }`; `GetterTypes<{ id: number }>` is `{ getId: () => number }`.
3. Rename the keys of the exported `getters` object: `getUser()` returns `'Max'`, `getCourse()` returns `'TypeScript'`, `getIsOnline()` returns `true`.
4. A getter with the wrong return type and the old key `user` must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
