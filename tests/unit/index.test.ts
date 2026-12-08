import { getPrimaryContact, users } from '../../src/index';

describe('arrays and tuples exercise', () => {
  it('returns the first user name inside a tuple', () => {
    expect(getPrimaryContact(users)).toEqual([true, 'Max']);
  });

  it('works for a list with a single user', () => {
    expect(getPrimaryContact([{ id: 7, name: 'Olga' }])).toEqual([true, 'Olga']);
  });

  it('returns a fallback tuple for an empty list', () => {
    expect(getPrimaryContact([])).toEqual([false, 'No users']);
  });
});
