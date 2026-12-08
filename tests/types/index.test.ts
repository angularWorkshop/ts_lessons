import { expect, test } from 'vitest';
import { formatUser, isAdult, sumPrices, type User } from '../../src/index';

// These assignments surface direct TypeScript mismatch errors while the signatures are wrong.
const sumPricesParametersMustBeReadonlyNumberArray: [readonly number[]] =
  null as unknown as Parameters<typeof sumPrices>;
const sumPricesReturnMustBeNumber: number = null as unknown as ReturnType<typeof sumPrices>;

const formatUserParametersMustMatchUser: [User] = null as unknown as Parameters<typeof formatUser>;
const formatUserReturnMustBeString: string = null as unknown as ReturnType<typeof formatUser>;

const isAdultParametersMustBeNumber: [number] = null as unknown as Parameters<typeof isAdult>;
const isAdultReturnMustBeBoolean: boolean = null as unknown as ReturnType<typeof isAdult>;

void sumPricesParametersMustBeReadonlyNumberArray;
void sumPricesReturnMustBeNumber;
void formatUserParametersMustMatchUser;
void formatUserReturnMustBeString;
void isAdultParametersMustBeNumber;
void isAdultReturnMustBeBoolean;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // A readonly list must be accepted: sumPrices promises not to change it.
  const cart: readonly number[] = [10, 20];
  const total: number = sumPrices(cart);
  void total;

  // @ts-expect-error prices are numbers, not strings
  sumPrices(['10', '20']);

  // @ts-expect-error a User needs both name and age
  formatUser({ name: 'Max' });

  // @ts-expect-error age is a number, not a string
  isAdult('18');
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
