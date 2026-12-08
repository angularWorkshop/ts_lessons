# Exercise 10.3: Typed fetch

## Task

`src/index.ts` has `fetchData<T>(url, guard, fetcher)`. Instead of a real network call it gets a `fetcher` function, so tests can pass any payload.

1. `fetchData` returns `Promise<T>`, where `T` comes from the `guard` you pass in.
2. If the guard rejects the payload, `fetchData` throws `Error` with the message `Invalid response for <url>`.
3. `isTodo` returns `true` only when `id` is a number, `title` is a string and `completed` is a boolean.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
