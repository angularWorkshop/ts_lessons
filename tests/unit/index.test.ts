import { greet, greetAll } from '../../src/index';

describe('first typed greeting', () => {
  it('greets one person', () => {
    expect(greet('Max')).toBe('Hello, Max!');
  });

  it('keeps the name exactly as given', () => {
    expect(greet('Anna Smith')).toBe('Hello, Anna Smith!');
  });

  it('greets many people in the same order', () => {
    expect(greetAll(['Max', 'Anna'])).toEqual(['Hello, Max!', 'Hello, Anna!']);
  });

  it('returns an empty array for an empty list', () => {
    expect(greetAll([])).toEqual([]);
  });

  it('leaves the input array unchanged', () => {
    const names = ['Max', 'Anna'];
    greetAll(names);
    expect(names).toEqual(['Max', 'Anna']);
  });
});
