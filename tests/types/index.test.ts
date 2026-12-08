import { expect, expectTypeOf, test } from 'vitest';
import { navigateTo, routes, type RoutePath } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf(routes).toEqualTypeOf<readonly ['/', '/courses', '/profile']>();
  expectTypeOf<RoutePath>().toEqualTypeOf<'/' | '/courses' | '/profile'>();
  expectTypeOf(routes[0]).toEqualTypeOf<'/'>();
  expectTypeOf(navigateTo).parameter(0).toEqualTypeOf<RoutePath>();

  const navigationMessage: string = navigateTo('/profile');
  void navigationMessage;

  // @ts-expect-error unknown routes must be rejected.
  const invalidRoute: RoutePath = '/admin';
  void invalidRoute;

  // @ts-expect-error navigateTo accepts only known routes.
  navigateTo('/admin');

  // @ts-expect-error the route list is read-only.
  routes.push('/admin');
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
