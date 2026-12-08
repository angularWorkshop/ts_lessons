export type MatchHandlers<T, E, R> = {
  ok: (value: T) => R;
  err: (error: E) => R;
};

export interface Result<T, E> {
  readonly kind: 'ok' | 'err';
  map<U>(fn: (value: T) => U): Result<U, E>;
  mapErr<F>(fn: (error: E) => F): Result<T, F>;
  match<R>(handlers: MatchHandlers<T, E, R>): R;
}

export interface JsonUser {
  id: string;
  name: string;
}

export function ok<T>(value: T): Result<T, never> {
  // TODO: a successful result keeps its value; decide which callbacks run on this branch.
  void value;
  return {
    kind: 'ok',
    map: () => {
      throw new Error('Not implemented');
    },
    mapErr: () => {
      throw new Error('Not implemented');
    },
    match: () => {
      throw new Error('Not implemented');
    },
  };
}

export function err<E>(error: E): Result<never, E> {
  // TODO: a failed result keeps its error; decide which callbacks run on this branch.
  void error;
  return {
    kind: 'err',
    map: () => {
      throw new Error('Not implemented');
    },
    mapErr: () => {
      throw new Error('Not implemented');
    },
    match: () => {
      throw new Error('Not implemented');
    },
  };
}

export function parseJsonResult(raw: string): Result<unknown, string> {
  // TODO: broken JSON must come back as an error value, not as an exception.
  return ok(JSON.parse(raw));
}

export function getUserNameUppercase(raw: string): Result<string, string> {
  return parseJsonResult(raw)
    .map((value) => value as JsonUser)
    .map((user) => user.name.toUpperCase());
}
