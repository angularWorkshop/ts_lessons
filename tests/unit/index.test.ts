import { InMemoryRepository, type Product, type User } from '../../src/index';

const max: User = { id: 'user-1', name: 'Max', email: 'max@example.com' };
const anna: User = { id: 'user-2', name: 'Anna', email: 'anna@example.com' };

describe('InMemoryRepository', () => {
  it('stores and returns users by their own string id', () => {
    const repository = new InMemoryRepository<User, string>();

    repository.save(max);

    expect(repository.getById('user-1')).toEqual(max);
    expect(repository.getById('user-404')).toBeUndefined();
    expect(repository.getAll()).toEqual([max]);
  });

  it('keeps entities with different ids apart', () => {
    const repository = new InMemoryRepository<User, string>();

    repository.save(max);
    repository.save(anna);

    expect(repository.getById('user-2')).toEqual(anna);
    expect(repository.getById('user-1')).toEqual(max);
    expect(repository.getAll()).toHaveLength(2);
  });

  it('update replaces the entity with the same id', () => {
    const repository = new InMemoryRepository<Product, number>();
    const firstVersion: Product = { id: 101, title: 'Keyboard', price: 120 };
    const updatedVersion: Product = { id: 101, title: 'Keyboard', price: 150 };

    repository.save(firstVersion);
    repository.update(updatedVersion);

    expect(repository.getById(101)).toEqual(updatedVersion);
    expect(repository.getAll()).toEqual([updatedVersion]);
  });

  it('delete returns true for a stored id and false for a missing one', () => {
    const repository = new InMemoryRepository<Product, number>();
    repository.save({ id: 101, title: 'Keyboard', price: 120 });

    expect(repository.delete(101)).toBe(true);
    expect(repository.getById(101)).toBeUndefined();
    expect(repository.delete(101)).toBe(false);
  });
});
