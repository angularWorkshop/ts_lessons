# Generic Form Validator

## Task

Work in `src/index.ts`.

1. Fix `ValidationSchema<T>`: the rules for each field get the type of that field. Every field needs an entry, optional fields included.
2. `isValid(result)` returns `true` for `valid: true` and narrows the union.
3. `validate(data, schema)` runs the rules of each field in order and keeps the first message that isn't `null` (an empty string `''` is an error too). Later rules of that field don't run; other fields are still checked. On success it returns `{ valid: true, data }` with the original object; on failure `{ valid: false, errors }` without `data`. Symbol keys work. Don't mutate the form or the rule arrays.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
