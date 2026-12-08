import { expect, test } from 'vitest';
import { filterUsersByStatus, Status, users } from '../../src/index';

type ExpectedUserRecord = {
  id: number;
  name: string;
  status: Status;
};

const usersMustUseExpectedStatusShape: readonly ExpectedUserRecord[] = users;
const filterUsersByStatusParametersMustBeTyped: [readonly ExpectedUserRecord[], Status] =
  null as unknown as Parameters<typeof filterUsersByStatus>;
const filterUsersByStatusReturnMustBeArray: ExpectedUserRecord[] =
  null as unknown as ReturnType<typeof filterUsersByStatus>;

void usersMustUseExpectedStatusShape;
void filterUsersByStatusParametersMustBeTyped;
void filterUsersByStatusReturnMustBeArray;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error a plain string is not a Status, use Status.Active
  filterUsersByStatus(users, 'active');

  // @ts-expect-error a status record needs a Status value, not a plain string
  const record: ExpectedUserRecord = { id: 4, name: 'Olga', status: 'active' };
  void record;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
