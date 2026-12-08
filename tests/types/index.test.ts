import { expectTypeOf } from 'vitest';
import {
  createBrand,
  err,
  mapResult,
  ok,
  type Brand,
  type DeepReadonly,
  type Err,
  type Ok,
  type Result,
} from '../../src/index';

describe('mini library types', () => {
  it('creates branded identifiers without widening them away', () => {
    type TaskId = Brand<string, 'TaskId'>;

    expectTypeOf(createBrand<string, 'TaskId'>('task-1')).toEqualTypeOf<TaskId>();
  });

  it('preserves nested readonly structure', () => {
    type Settings = DeepReadonly<{
      meta: {
        retries: number;
      };
      labels: string[];
    }>;

    expectTypeOf<Settings>().toEqualTypeOf<{
      readonly meta: {
        readonly retries: number;
      };
      readonly labels: readonly string[];
    }>();
  });

  it('keeps result generics through transformations', () => {
    expectTypeOf(ok(1)).toEqualTypeOf<Ok<number>>();
    expectTypeOf(err('offline')).toEqualTypeOf<Err<string>>();
    expectTypeOf(mapResult).parameter(0).toMatchTypeOf<Result<unknown, unknown>>();
    expectTypeOf<Result<string, string>>().toMatchTypeOf<Ok<string> | Err<string>>();
  });
});

// Compile-only checks: nothing here runs during Vitest.
function publicContracts(): void {
  type TaskId = Brand<string, 'TaskId'>;

  // @ts-expect-error a plain string is not a branded TaskId.
  const id: TaskId = 'task-1';

  const settings: DeepReadonly<{ meta: { retries: number }; labels: string[] }> = {
    meta: { retries: 1 },
    labels: ['a'],
  };

  // @ts-expect-error nested properties are readonly too.
  settings.meta.retries = 2;

  // @ts-expect-error readonly arrays have no push.
  settings.labels.push('b');

  const failed = err('offline') as Result<number, 'offline'>;

  expectTypeOf(mapResult(failed, (value) => value * 2)).toEqualTypeOf<Result<number, 'offline'>>();

  void id;
}

void publicContracts;
