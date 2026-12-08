export const routes = ['/', '/courses', '/profile'];

// TODO: RoutePath accepts any string now. Derive it from routes, so that only these three paths pass.
export type RoutePath = string;

export function navigateTo(route: RoutePath): string {
  return `Navigating to ${route}`;
}
