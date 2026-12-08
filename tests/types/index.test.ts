import { expect, test } from 'vitest';
import {
  addUsd,
  convertEurToUsd,
  eur,
  formatMoney,
  rub,
  usd,
  type EUR,
  type RUB,
  type USD,
} from '../../src/index.js';

const tenEur: EUR = eur(10);
const fifteenUsd: USD = usd(15);
const ninetyRub: RUB = rub(90);
const convertedUsd: USD = convertEurToUsd(tenEur, 1.1);
const totalUsd: USD = addUsd(fifteenUsd, convertedUsd);

void ninetyRub;
void totalUsd;

// @ts-expect-error USD must not be assignable to EUR.
const invalidEur: EUR = fifteenUsd;

// @ts-expect-error addUsd must reject EUR values.
addUsd(tenEur, fifteenUsd);

// @ts-expect-error addUsd must reject RUB values.
addUsd(fifteenUsd, ninetyRub);

// @ts-expect-error convertEurToUsd expects EUR as the source currency.
convertEurToUsd(fifteenUsd, 1.1);

// @ts-expect-error a plain number is not USD: use usd().
const rawUsd: USD = 15;

// @ts-expect-error formatMoney takes branded amounts only.
formatMoney(15, 'USD');

// @ts-expect-error arithmetic drops the brand: the sum is a plain number.
const lostBrand: USD = fifteenUsd + fifteenUsd;

// A branded amount is still a number wherever a number is expected.
const plainAmount: number = fifteenUsd;
const rounded: string = fifteenUsd.toFixed(2);

void invalidEur;
void rawUsd;
void lostBrand;
void plainAmount;
void rounded;

test('branded currencies compile correctly', () => {
  expect(true).toBe(true);
});
