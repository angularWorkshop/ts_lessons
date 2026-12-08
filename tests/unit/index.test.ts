import { add, sumAll } from '../../src/index';

describe('overloaded add exercise', () => {
  it('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-2, 2)).toBe(0);
  });

  it('adds numbers but joins strings', () => {
    expect(add('Type', 'Script')).toBe('TypeScript');
    expect(add('1', '2')).toBe('12');
    expect(add(1, 2)).toBe(3);
  });

  it('sums multiple numbers with a rest parameter', () => {
    expect(sumAll(2, 3, 5)).toBe(10);
  });

  it('handles one argument and no arguments', () => {
    expect(sumAll(7)).toBe(7);
    expect(sumAll()).toBe(0);
  });
});
