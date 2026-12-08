import { expect, expectTypeOf, test } from 'vitest';
import {
  buildOrderReceipt,
  calculateDiscount,
  calculateSubtotal,
  formatCents,
  getShippingCost,
  type Coupon,
  type LineItem,
  type OrderReceipt,
  type ShippingZone,
} from '../../src/index.js';

// Compile-only checks: nothing here runs during Vitest.
function migrationContracts(): void {
  const items: LineItem[] = [
    { sku: 'A', quantity: 2, priceCents: 1500 },
    { sku: 'B', quantity: 1, priceCents: 4000 },
  ];

  const zone: ShippingZone = 'local';
  const coupon: Coupon = { type: 'percent', value: 10 };
  const receipt: OrderReceipt = buildOrderReceipt(items, zone, coupon);

  expectTypeOf(buildOrderReceipt).returns.toEqualTypeOf<OrderReceipt>();
  expectTypeOf(calculateSubtotal).returns.toEqualTypeOf<number>();
  expectTypeOf(formatCents).returns.toEqualTypeOf<string>();
  expectTypeOf(getShippingCost).parameters.toEqualTypeOf<[zone: ShippingZone, itemCount: number]>();

  void receipt;

  // @ts-expect-error shipping zone must be a strict union.
  buildOrderReceipt(items, 'moon-base', coupon);

  // @ts-expect-error quantity must stay numeric during migration.
  calculateSubtotal([{ sku: 'A', quantity: '2', priceCents: 1500 }]);

  // @ts-expect-error a percent coupon needs its value.
  calculateDiscount(7000, { type: 'percent' });

  // @ts-expect-error formatCents takes cents as a number.
  formatCents('7000');

  // @ts-expect-error the zone comes from ShippingZone.
  getShippingCost('moon-base', 1);
}

void migrationContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
