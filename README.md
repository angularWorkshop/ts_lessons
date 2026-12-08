# Capstone 3: Type-Safe Mini-Framework

A small router framework: route definitions with Zod schemas, branded types, `Result`-based errors, and the `@logged` and `@cached` decorators. Input validation, the decorators and the package manifest are ready. What's missing is the core of the router in `src/router.ts`.

## Task

1. `buildPath(name, input)`: after validation, replace every `:param` in the route path with the URL-encoded param value, add the search values as a query string (`?tab=settings`, undefined values skipped, no `?` when empty) and return `ok(path)` as a `RoutePath`. A `:param` with no value gives `Err` with code `MISSING_PARAM`, message `Missing params: <names>` and the names in `issues`.
2. `navigate(name, input)`: after validation, build the path with `buildPath` and return `ok` with the navigation record from `createRouteRecord`. Errors from validation or `buildPath` are returned as they are.
3. Keep validation, logging (`buildPath:2`, `navigate:2`) and caching (a repeated `buildPath` with the same input returns the cached result) working.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
