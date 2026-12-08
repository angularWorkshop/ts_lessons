import { navigateTo, routes } from '../../src/index';

describe('routes', () => {
  it('keeps the route list and navigates to every known route', () => {
    expect(routes).toEqual(['/', '/courses', '/profile']);
    expect(routes.map((route) => navigateTo(route))).toEqual([
      'Navigating to /',
      'Navigating to /courses',
      'Navigating to /profile',
    ]);
  });
});
