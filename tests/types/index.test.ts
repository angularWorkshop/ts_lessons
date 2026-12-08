import { expect, expectTypeOf, test } from 'vitest';
import { resolveValue, type UnwrapPromise } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf<UnwrapPromise<Promise<string>>>().toEqualTypeOf<string>();
  expectTypeOf<UnwrapPromise<Promise<Promise<number>>>>().toEqualTypeOf<number>();
  expectTypeOf<UnwrapPromise<boolean>>().toEqualTypeOf<boolean>();
  expectTypeOf<UnwrapPromise<string | Promise<number>>>().toEqualTypeOf<string | number>();

  expectTypeOf(resolveValue(Promise.resolve(Promise.resolve('ts')))).toEqualTypeOf<Promise<string>>();
  expectTypeOf(resolveValue(42)).toEqualTypeOf<Promise<number>>();

  // @ts-expect-error A promise of a number does not resolve to a string.
  const wrong: Promise<string> = resolveValue(Promise.resolve(1));
  void wrong;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
