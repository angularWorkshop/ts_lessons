# Exercise 15.1: Type-safe events

## Task

1. `EventName<T>` is `on` + each key of `T` with a capital first letter: `EventName<ProfileEvents>` is `'onName' | 'onAge' | 'onIsOnline'`.
2. `emitter.on(event, handler)` and `emitter.emit(event, value)` accept only those names, and the value type follows the event: `onName` carries a `string`, `onAge` a `number`, `onIsOnline` a `boolean`.
3. `'nameChanged'` as an event name, `emit('onName', 42)`, a handler `(value: string)` for `onAge`, and `emit('onEmail', …)` must not compile.

The emitter already works at runtime, so Vitest is green from the start. Watch the `TYPE ERRORS` block in the terminal.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
