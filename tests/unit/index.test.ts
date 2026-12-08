import { filterValues, mapValues } from '../../src/index';

// The helpers already work at runtime: these tests make sure typing them does not change behavior.
describe('callback typing exercise', () => {
  it('maps numbers to strings', () => {
    expect(mapValues([1, 2, 3], (value: number) => `#${value}`)).toEqual(['#1', '#2', '#3']);
  });

  it('passes the index as the second callback argument', () => {
    expect(mapValues(['a', 'b'], (value: string, index: number) => `${index}:${value}`)).toEqual(['0:a', '1:b']);
  });

  it('filters values with a typed predicate', () => {
    expect(filterValues([1, 2, 3, 4], (value: number) => value % 2 === 0)).toEqual([2, 4]);
  });

  it('returns empty arrays for empty input', () => {
    expect(mapValues([], (value: number) => value * 2)).toEqual([]);
    expect(filterValues([], (value: number) => value > 0)).toEqual([]);
  });
});
