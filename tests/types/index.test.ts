import { expect, expectTypeOf, test } from 'vitest';
import { getPrimaryContact, users } from '../../src/index';

type ExpectedUser = {
  id: number;
  name: string;
};

const usersMustBeReadonlyArray: readonly ExpectedUser[] = users;
const getPrimaryContactParametersMustUseReadonlyUsers: [readonly ExpectedUser[]] =
  null as unknown as Parameters<typeof getPrimaryContact>;
const getPrimaryContactReturnMustBeTuple: [boolean, string] = null as unknown as ReturnType<typeof getPrimaryContact>;

void usersMustBeReadonlyArray;
void getPrimaryContactParametersMustUseReadonlyUsers;
void getPrimaryContactReturnMustBeTuple;

expectTypeOf(getPrimaryContact).returns.toEqualTypeOf<[boolean, string]>();

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error users is a readonly array
  users.push({ id: 3, name: 'Olga' });

  // @ts-expect-error every user needs a name
  getPrimaryContact([{ id: 1 }]);

  // A readonly list must be accepted.
  const team: readonly ExpectedUser[] = [{ id: 5, name: 'Ivan' }];
  const contact = getPrimaryContact(team);

  // @ts-expect-error the tuple has exactly two elements
  const third = contact[2];
  void third;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
