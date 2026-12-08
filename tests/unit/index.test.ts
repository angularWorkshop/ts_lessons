import { formatUser, sumPrices } from '../../src/index';

describe('function samples', () => {
  it('keep working while you add types', () => {
    expect(formatUser('Max', 29)).toBe('Max (29)');
    expect(sumPrices(10, 15, 25)).toBe(50);
    expect(sumPrices()).toBe(0);
  });
});
