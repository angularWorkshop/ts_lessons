import { expectTypeOf } from 'vitest';
import { add, multiply, clamp, range, createStats, type Stats } from '../../src/index.js';

describe('math-utils type declarations', () => {
  it('add accepts numbers and returns number', () => {
    expectTypeOf(add(1, 2)).not.toBeAny();
    expectTypeOf(add(1, 2)).toBeNumber();
  });

  it('multiply accepts numbers and returns number', () => {
    expectTypeOf(multiply(2, 3)).not.toBeAny();
    expectTypeOf(multiply(2, 3)).toBeNumber();
  });

  it('clamp accepts numbers and returns number', () => {
    expectTypeOf(clamp(5, 0, 10)).not.toBeAny();
    expectTypeOf(clamp(5, 0, 10)).toBeNumber();
  });

  it('range returns number[]', () => {
    expectTypeOf(range(0, 5)).not.toBeAny();
    expectTypeOf(range(0, 5)).toEqualTypeOf<number[]>();
  });

  it('createStats accepts number[] and returns Stats', () => {
    expectTypeOf(createStats([1, 2, 3])).not.toBeAny();
    expectTypeOf(createStats([1, 2, 3])).toEqualTypeOf<Stats>();
  });

  it('Stats has correct numeric fields', () => {
    expectTypeOf<Stats>().toHaveProperty('min').toBeNumber();
    expectTypeOf<Stats>().toHaveProperty('max').toBeNumber();
    expectTypeOf<Stats>().toHaveProperty('mean').toBeNumber();
    expectTypeOf<Stats>().toHaveProperty('count').toBeNumber();
  });

  it('rejects arguments the library cannot handle', () => {
    // Never called: these lines only need to fail type checking.
    function wrongCalls() {
      // @ts-expect-error add takes numbers, not strings
      add('2', 3);
      // @ts-expect-error the step of range is a number
      range(0, 10, '2');
      // @ts-expect-error createStats takes an array of numbers
      createStats(['1', '2']);
    }
    expectTypeOf(wrongCalls).toBeFunction();
  });

  it('Stats requires every field', () => {
    const full: Stats = { min: 1, max: 9, mean: 4.6, count: 5 };
    expectTypeOf(full.count).toBeNumber();
    // @ts-expect-error count is missing
    const partial: Stats = { min: 1, max: 9, mean: 4.6 };
    expect(partial.min).toBe(1);
  });
});
