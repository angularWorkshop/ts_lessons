import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildOrderReceipt, calculateDiscount, calculateSubtotal, formatCents, getShippingCost } from '../../src/index.js';

const legacyModules = ['discounts', 'index', 'money', 'receipt', 'shipping'];

function projectFile(path: string): URL {
  return new URL(`../../${path}`, import.meta.url);
}

describe('migration', () => {
  it('turns every legacy module into a .ts file and leaves no .js behind', () => {
    for (const name of legacyModules) {
      expect(existsSync(projectFile(`src/legacy/${name}.ts`)), `src/legacy/${name}.ts`).toBe(true);
      expect(existsSync(projectFile(`src/legacy/${name}.js`)), `src/legacy/${name}.js`).toBe(false);
    }
  });

  it('turns allowJs off in tsconfig.json', () => {
    const tsconfig = JSON.parse(readFileSync(projectFile('tsconfig.json'), 'utf8')) as {
      compilerOptions?: { allowJs?: boolean };
    };

    expect(tsconfig.compilerOptions?.allowJs ?? false).toBe(false);
  });
});

describe('legacy module runtime behavior', () => {
  it('calculates subtotal and formats cents', () => {
    expect(
      calculateSubtotal([
        { sku: 'A', quantity: 2, priceCents: 1500 },
        { sku: 'B', quantity: 1, priceCents: 4000 },
      ]),
    ).toBe(7000);
    expect(calculateSubtotal([])).toBe(0);

    expect(formatCents(7000)).toBe('$70.00');
  });

  it('calculates discount and shipping', () => {
    expect(calculateDiscount(7000, { type: 'percent', value: 10 })).toBe(700);
    expect(calculateDiscount(7000, { type: 'fixed', value: 2500 })).toBe(2500);
    expect(calculateDiscount(1000, { type: 'fixed', value: 2500 })).toBe(1000);
    expect(calculateDiscount(7000)).toBe(0);
    expect(getShippingCost('local', 3)).toBe(700);
    expect(getShippingCost('intl', 0)).toBe(0);
  });

  it('builds an order receipt', () => {
    expect(
      buildOrderReceipt(
        [
          { sku: 'A', quantity: 2, priceCents: 1500 },
          { sku: 'B', quantity: 1, priceCents: 4000 },
        ],
        'intl',
        { type: 'percent', value: 10 },
      ),
    ).toEqual({
      itemCount: 3,
      subtotalCents: 7000,
      discountCents: 700,
      shippingCents: 1700,
      totalCents: 8000,
      summaryLabel: '3 items • $80.00',
    });
  });
});
