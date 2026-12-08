import { expect, test } from 'vitest';
import { adminUser, printUser } from '../../src/index';

type ExpectedUser = {
  id: number;
  name: string;
  email?: string;
};

type ExpectedAdmin = ExpectedUser & {
  readonly permissions: readonly string[];
};

const printUserParametersMustBeTyped: [ExpectedUser] = null as unknown as Parameters<typeof printUser>;
const printUserReturnMustBeString: string = null as unknown as ReturnType<typeof printUser>;
const adminUserMustMatchExpectedShape: ExpectedAdmin = adminUser;

void printUserParametersMustBeTyped;
void printUserReturnMustBeString;
void adminUserMustMatchExpectedShape;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error permissions is a readonly array
  adminUser.permissions.push('delete-course');

  // @ts-expect-error permissions is a readonly property
  adminUser.permissions = [];

  // @ts-expect-error a user needs a name
  printUser({ id: 3 });
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
