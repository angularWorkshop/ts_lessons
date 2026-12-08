# Exercise 16.2: Routes with as const

## Task

1. Keep the list `routes` exactly as it is: `['/', '/courses', '/profile']`, and make it a read-only tuple with literal values.
2. Derive `RoutePath` from `routes` instead of `string`: `RoutePath` is `'/' | '/courses' | '/profile'`.
3. `navigateTo(route)` accepts a `RoutePath` and returns `'Navigating to <route>'`.
4. `const invalidRoute: RoutePath = '/admin'`, `navigateTo('/admin')` and `routes.push('/admin')` must not compile.

The runtime already works, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
