import { expect, expectTypeOf, test } from 'vitest';
import { add, sumAll } from '../../src/index';

const addNumbersMustReturnNumber: number = add(1, 2);
const addStringsMustReturnString: string = add('a', 'b');
const sumAllParametersMustBeNumbersOnly: number[] = null as unknown as Parameters<typeof sumAll>;
const sumAllReturnMustBeNumber: number = null as unknown as ReturnType<typeof sumAll>;

void addNumbersMustReturnNumber;
void addStringsMustReturnString;
void sumAllParametersMustBeNumbersOnly;
void sumAllReturnMustBeNumber;

expectTypeOf(add(1, 2)).toEqualTypeOf<number>();
expectTypeOf(add('a', 'b')).toEqualTypeOf<string>();

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error mixing a number and a string is not allowed
  add(1, 'a');

  // @ts-expect-error mixing a string and a number is not allowed
  add('a', 1);

  // @ts-expect-error sumAll takes numbers only
  sumAll(1, '2');
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
