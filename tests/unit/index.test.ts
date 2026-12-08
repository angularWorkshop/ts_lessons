import { formatUser, isAdult, sumPrices } from '../../src/index';

// The functions already work: these tests make sure typing them does not change behavior.
describe('legacy js helpers', () => {
  it('sums prices', () => {
    expect(sumPrices([10, 15.5, 4.5])).toBe(30);
  });

  it('returns 0 for an empty price list', () => {
    expect(sumPrices([])).toBe(0);
  });

  it('formats the user label', () => {
    expect(formatUser({ name: 'Max', age: 28 })).toBe('Max (28)');
  });

  it('treats 18 as adult and 17 as not adult', () => {
    expect(isAdult(18)).toBe(true);
    expect(isAdult(17)).toBe(false);
  });
});
