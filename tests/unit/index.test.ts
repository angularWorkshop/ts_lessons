import { describe, expect, it, vi } from 'vitest';
import { fetchData, isTodo, type Todo } from '../../src/index';

const todo: Todo = {
  id: 1,
  title: 'Learn generics',
  completed: false,
};

describe('fetchData', () => {
  it('resolves with a valid payload and rejects an invalid one', async () => {
    const fetcher = vi.fn(async () => todo);

    await expect(fetchData('/todos/1', isTodo, fetcher)).resolves.toEqual(todo);
    expect(fetcher).toHaveBeenCalledWith('/todos/1');

    const brokenFetcher = vi.fn(async () => ({
      id: 'wrong',
      title: 'Broken payload',
      completed: 'nope',
    }));

    await expect(fetchData('/todos/1', isTodo, brokenFetcher)).rejects.toThrow(
      'Invalid response for /todos/1',
    );
  });

  it('puts the requested url into the error message', async () => {
    const fetcher = vi.fn(async () => null);

    await expect(fetchData('/todos/42', isTodo, fetcher)).rejects.toThrow(
      'Invalid response for /todos/42',
    );
  });
});

describe('isTodo', () => {
  it('accepts only objects with the right type in every field', () => {
    expect(isTodo(todo)).toBe(true);
    expect(isTodo({ id: '1', title: 'Learn generics', completed: false })).toBe(false);
    expect(isTodo({ id: 1, title: 42, completed: false })).toBe(false);
    expect(isTodo({ id: 1, title: 'Learn generics', completed: 'no' })).toBe(false);
    expect(isTodo({ id: 1, completed: false })).toBe(false);
    expect(isTodo(null)).toBe(false);
    expect(isTodo('todo')).toBe(false);
  });
});
