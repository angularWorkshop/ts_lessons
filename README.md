# Exercise 8.2: Discriminated union events

## Task

In `src/index.ts`, `AppEvent` is a union of three events with a common `type` field: `click` (`x`, `y`), `scroll` (`offsetY`), `keypress` (`key`). Keep it as is.

1. `assertNever(value: never): never` throws an `Error`. Its parameter must be `never`, so the compiler rejects any call with a real value.
2. `describeEvent(event: AppEvent): string` handles every event type in a `switch` on `event.type` and passes `event` to `assertNever` in `default`:
   - `click` → `'Click at <x>:<y>'`, e.g. `'Click at 10:20'`;
   - `scroll` → `'Scroll to <offsetY>'`, e.g. `'Scroll to 120'`;
   - `keypress` → `'Key pressed: <key>'`, e.g. `'Key pressed: Enter'`.

## Rules

- `assertNever('x')` must not compile.
- A `switch` without the `keypress` case that calls `assertNever(event)` in `default` must not compile.
- `{ type: 'keypress' }` without `key` is not an `AppEvent`.
- No `any`, no `as`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
