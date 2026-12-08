# Exercise 27.1: migrate a JS module to TypeScript

## Goal

Move the small JavaScript module in `src/legacy/` to TypeScript without changing what it does.

## Task

1. Rename every file in `src/legacy/` from `.js` to `.ts`: `discounts`, `index`, `money`, `receipt`, `shipping`. No `.js` files are left there.
2. Turn `allowJs` off in `tsconfig.json` (remove it or set it to `false`).
3. Type every exported function with the types from `src/contracts.ts`: `LineItem`, `ShippingZone`, `Coupon`, `OrderReceipt`.
4. Keep the behavior and the public exports of `src/index.ts`.

## Rules

- `buildOrderReceipt(items, 'moon-base', coupon)`, `getShippingCost('moon-base', 1)`, a line item with `quantity: '2'`, a percent coupon without `value` and `formatCents('7000')` must not compile.
- No `any`.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
