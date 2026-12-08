import { BankAccount } from '../../src/index';

describe('bank account exercise', () => {
  it('keeps the balance when a withdraw fails', () => {
    const account = new BankAccount('acc-1', 100);

    expect(account.deposit(50)).toBe(150);
    expect(account.withdraw(20)).toBe(130);
    expect(() => account.withdraw(1000)).toThrow('Insufficient funds');
    expect(account.getBalance()).toBe(130);
  });

  it('throws when there are not enough funds', () => {
    const account = new BankAccount('acc-2', 40);

    expect(() => account.withdraw(100)).toThrow('Insufficient funds');
  });

  it('allows withdrawing exactly the whole balance, but not a cent more', () => {
    const account = new BankAccount('acc-3', 40);

    expect(account.withdraw(40)).toBe(0);
    expect(() => account.withdraw(1)).toThrow('Insufficient funds');
  });

  it('tracks the number of created accounts', () => {
    const before = BankAccount.createdCount;

    const empty = new BankAccount('acc-4');
    new BankAccount('acc-5', 0);

    expect(BankAccount.createdCount).toBe(before + 2);
    expect(empty.getBalance()).toBe(0);
  });
});
