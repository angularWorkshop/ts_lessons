import { expectTypeOf } from 'vitest';
import { parseJson, getLength, double, sum, clamp } from '../../src/index.js';

describe('lint-fixed type contracts', () => {
  it('parseJson returns unknown after fixing any', () => {
    expectTypeOf(parseJson('1')).not.toBeAny();
    expectTypeOf(parseJson('1')).toBeUnknown();
  });

  it('parsed JSON must be checked before use', () => {
    // Never called: this line only needs to fail type checking.
    function useWithoutCheck() {
      // @ts-expect-error the result of parseJson is unknown until narrowed
      return parseJson('1').toFixed();
    }
    expectTypeOf(useWithoutCheck).toBeFunction();
  });

  it('getLength handles undefined safely', () => {
    expectTypeOf(getLength).parameter(0).toEqualTypeOf<string | undefined>();
  });

  it('double returns number', () => {
    expectTypeOf(double(1)).toBeNumber();
  });

  it('sum returns number', () => {
    expectTypeOf(sum([1])).toBeNumber();
  });

  it('clamp returns number', () => {
    expectTypeOf(clamp(1, 0, 10)).toBeNumber();
  });
});
