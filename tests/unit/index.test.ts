import { createUser, updateUser } from '../../src/index';

describe('CRUD DTO helpers', () => {
  it('creates a full user from a create dto', () => {
    const before = Date.now();
    const createdUser = createUser({
      name: 'Max',
      email: 'max@example.com',
    });

    expect(createdUser.id).toBe('user:max@example.com');
    expect(createdUser.name).toBe('Max');
    expect(createdUser.email).toBe('max@example.com');
    expect(createdUser.createdAt).toBeInstanceOf(Date);
    expect(createdUser.createdAt.getTime()).toBeGreaterThanOrEqual(before);
  });

  it('builds the id from the email', () => {
    expect(createUser({ name: 'Anna', email: 'anna@example.com' }).id).toBe('user:anna@example.com');
  });

  it('updates only provided fields and keeps id and createdAt', () => {
    const user = createUser({ name: 'Max', email: 'max@example.com' });

    const updated = updateUser(user, { name: 'Anna' });

    expect(updated).toEqual({
      id: 'user:max@example.com',
      name: 'Anna',
      email: 'max@example.com',
      createdAt: user.createdAt,
    });
  });

  it('returns a new object and leaves the original user unchanged', () => {
    const user = createUser({ name: 'Max', email: 'max@example.com' });

    const updated = updateUser(user, { email: 'max@new.example.com' });

    expect(updated).not.toBe(user);
    expect(updated.email).toBe('max@new.example.com');
    expect(user.email).toBe('max@example.com');
    expect(updated.id).toBe('user:max@example.com');
  });
});
