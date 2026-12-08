import { expect, expectTypeOf, test } from 'vitest';
import { getters, type GetterTypes, type ServiceState } from '../../src/index';

type ExpectedGetterTypes = {
  getUser: () => string;
  getCourse: () => string;
  getIsOnline: () => boolean;
};

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf<GetterTypes<ServiceState>>().toEqualTypeOf<ExpectedGetterTypes>();
  expectTypeOf(getters).toEqualTypeOf<ExpectedGetterTypes>();
  expectTypeOf<GetterTypes<{ id: number }>>().toEqualTypeOf<{ getId: () => number }>();

  const wrongReturn: GetterTypes<ServiceState> = {
    // @ts-expect-error getUser must return the type of user: string.
    getUser: () => 42,
    getCourse: () => 'TypeScript',
    getIsOnline: () => true,
  };
  void wrongReturn;

  // @ts-expect-error original property names must not remain in the remapped type.
  const invalidOriginalGetterShape: { user: () => string } = getters;
  void invalidOriginalGetterShape;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
