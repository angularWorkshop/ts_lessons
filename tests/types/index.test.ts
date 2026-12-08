import { expect, expectTypeOf, test } from 'vitest';
import { fetchData, isTodo, type Todo } from '../../src/index';

type User = {
  id: string;
  name: string;
};

const isUser = (value: unknown): value is User => {
  return typeof value === 'object' && value !== null && 'id' in value && 'name' in value;
};

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts(fetcher: (url: string) => Promise<unknown>) {
  expectTypeOf(fetchData('/todos/1', isTodo, fetcher)).toEqualTypeOf<Promise<Todo>>();
  expectTypeOf(fetchData('/users/1', isUser, fetcher)).toEqualTypeOf<Promise<User>>();

  const typedTodoPromise: Promise<Todo> = fetchData('/todos/1', isTodo, fetcher);
  void typedTodoPromise;

  // @ts-expect-error The generic result must follow the provided guard.
  const wrongPromise: Promise<Todo> = fetchData('/users/1', isUser, fetcher);
  void wrongPromise;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
