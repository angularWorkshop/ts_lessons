import { expect, expectTypeOf, test } from 'vitest';
import { Stack, numberStack, stringStack } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf(numberStack).toEqualTypeOf<Stack<number>>();
  expectTypeOf(stringStack).toEqualTypeOf<Stack<string>>();
  expectTypeOf(stringStack.push).parameter(0).toEqualTypeOf<string>();
  expectTypeOf(stringStack.pop).returns.toEqualTypeOf<string | undefined>();
  expectTypeOf(numberStack.peek).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(new Stack<boolean>().pop()).toEqualTypeOf<boolean | undefined>();

  // @ts-expect-error Stack<string> must reject numbers.
  stringStack.push(42);
  // @ts-expect-error Stack<number> must reject strings.
  numberStack.push('42');
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
