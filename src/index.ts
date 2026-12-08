export type TypeGuard<T> = (value: unknown) => value is T;

export type Fetcher = (url: string) => Promise<unknown>;

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

// TODO: the caller gets Promise<unknown> back, and a payload the guard rejects turns into null.
export async function fetchData<T>(
  url: string,
  guard: TypeGuard<T>,
  fetcher: Fetcher,
): Promise<unknown> {
  const payload = await fetcher(url);

  if (!guard(payload)) {
    return null;
  }

  return payload;
}

// TODO: an object with an id is not necessarily a Todo.
export function isTodo(value: unknown): value is Todo {
  return typeof value === 'object' && value !== null && 'id' in value;
}
