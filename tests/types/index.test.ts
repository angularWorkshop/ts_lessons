import { expect, expectTypeOf, test } from 'vitest';
import { formatUser, sumPrices, type MyParameters, type MyReturnType } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf<MyReturnType<typeof formatUser>>().toEqualTypeOf<string>();
  expectTypeOf<MyParameters<typeof formatUser>>().toEqualTypeOf<[string, number]>();
  expectTypeOf<MyReturnType<typeof sumPrices>>().toEqualTypeOf<number>();
  expectTypeOf<MyParameters<typeof sumPrices>>().toEqualTypeOf<number[]>();
  expectTypeOf<MyReturnType<() => void>>().toEqualTypeOf<void>();
  expectTypeOf<MyParameters<() => void>>().toEqualTypeOf<[]>();
  expectTypeOf<MyReturnType<(id: number) => Promise<string>>>().toEqualTypeOf<Promise<string>>();

  // @ts-expect-error MyReturnType accepts only function types.
  type InvalidReturnType = MyReturnType<string>;
  // @ts-expect-error MyParameters accepts only function types.
  type InvalidParameters = MyParameters<number>;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
