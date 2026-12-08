import { expect, expectTypeOf, test } from 'vitest';
import {
  createUser,
  updateUser,
  type CreateUserDto,
  type UpdateUserDto,
  type User,
} from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts(user: User) {
  expectTypeOf<CreateUserDto>().toEqualTypeOf<{ name: string; email: string }>();
  expectTypeOf<UpdateUserDto>().toEqualTypeOf<{ name?: string; email?: string }>();
  expectTypeOf(createUser).returns.toEqualTypeOf<User>();
  expectTypeOf(updateUser).returns.toEqualTypeOf<User>();

  const createDtoShape: CreateUserDto = { name: 'Max', email: 'max@example.com' };
  const updateDtoShape: UpdateUserDto = { name: 'Anna' };
  const emptyPatch: UpdateUserDto = {};
  void createDtoShape;
  void updateDtoShape;
  void emptyPatch;

  const createWithId: CreateUserDto = {
    // @ts-expect-error create dto must not contain id.
    id: 'user:max@example.com',
    name: 'Max',
    email: 'max@example.com',
  };
  const createWithDate: CreateUserDto = {
    name: 'Max',
    email: 'max@example.com',
    // @ts-expect-error create dto must not contain createdAt.
    createdAt: new Date(),
  };
  void createWithId;
  void createWithDate;

  // @ts-expect-error create dto requires email.
  createUser({ name: 'Max' });

  updateUser(user, {
    // @ts-expect-error a patch cannot change the id.
    id: 'user:other@example.com',
  });
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
