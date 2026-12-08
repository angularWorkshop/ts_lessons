# Topic 3.1 — Typed Variables

This branch contains the completed solution.

## Task

Finish `src/index.ts`.

1. Give the exported variables their types and values: `studentName: string` = `'Max'`, `studentAge: number` = `28`, `isStudentActive: boolean` = `true`.
2. Implement `describeUnknownValue(value: unknown): string`:
   - a string → `'String: <value>'` (`''` → `'String: '`);
   - a number → `'Number: <value>'` (`0` → `'Number: 0'`, `NaN` → `'Number: NaN'`);
   - a boolean → `'Boolean: <value>'` (`false` too);
   - anything else (`null`, `undefined`, objects, arrays) → `'Unsupported value'`.

## Rules

- The parameter stays `unknown`. No `any` anywhere: the type tests check the exact types.
- `const nameAsNumber: number = studentName` must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
