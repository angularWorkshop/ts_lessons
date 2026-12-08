# Exercise 7.2: Abstract Shape

This branch contains the completed solution.

## Task

In `src/index.ts`:

1. `Shape` is an `abstract class` with `abstract area(): number`; `new Shape()` must not compile.
2. `Circle(radius)` and `Rectangle(width, height)` extend `Shape` and override `area()`: `Math.PI * radius * radius` and `width * height`. Their constructor fields stay `public readonly`.
3. `sumAreas(shapes: readonly Shape[]): number` returns the total area, `0` for an empty list.

## Rules

- `new Circle(1) instanceof Shape` is `true`.
- A class that extends `Shape` without `area()` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
