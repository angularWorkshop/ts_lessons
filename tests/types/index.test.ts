import { expect, expectTypeOf, test } from 'vitest';
import { filterValues, mapValues, type Predicate } from '../../src/index';

const mapValuesResultMustBeStringArray: string[] = mapValues([1, 2, 3], (value: number) => `${value}`);
const filterValuesResultMustStayNumberArray: number[] = filterValues([1, 2, 3], (value: number) => value > 1);
const predicateMustAcceptGenericValue: Predicate<number> = (value: number) => value > 0;

void mapValuesResultMustBeStringArray;
void filterValuesResultMustStayNumberArray;
void predicateMustAcceptGenericValue;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // Callback parameters are inferred from the array, no annotation needed.
  expectTypeOf(mapValues(['a', 'bb'], (value) => value.length)).toEqualTypeOf<number[]>();
  expectTypeOf(filterValues(['a', 'bb'], (value) => value.length > 1)).toEqualTypeOf<string[]>();

  // Readonly arrays are accepted.
  const scores: readonly number[] = [1, 2];
  const positive: number[] = filterValues(scores, (value) => value > 0);
  void positive;

  // @ts-expect-error the callback must accept the element type
  mapValues([1, 2], (value: string) => value.toUpperCase());

  // @ts-expect-error a predicate must return a boolean
  filterValues([1, 2], (value: number) => `${value}`);

  // @ts-expect-error Predicate<string> takes strings only
  const isLong: Predicate<string> = (value: number) => value > 3;
  void isLong;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
