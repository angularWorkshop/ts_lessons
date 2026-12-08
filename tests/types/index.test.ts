import { expect, test } from 'vitest';
import { BankAccount } from '../../src/index';

const createdCountMustBeNumber: number = BankAccount.createdCount;
const account = new BankAccount('acc-6', 10);
const getBalanceReturnMustBeNumber: number = account.getBalance();
const bankAccountPublicKeysMustStayEncapsulated: 'deposit' | 'withdraw' | 'getBalance' | 'id' =
  null as unknown as keyof BankAccount;

void createdCountMustBeNumber;
void getBalanceReturnMustBeNumber;
void bankAccountPublicKeysMustStayEncapsulated;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error balance must not be publicly readable
  void account.balance;

  // @ts-expect-error balance must not be publicly writable
  account.balance = 1_000_000;

  // @ts-expect-error id is readonly
  account.id = 'acc-hacked';

  // @ts-expect-error createdCount belongs to the class, not to an instance
  void account.createdCount;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
