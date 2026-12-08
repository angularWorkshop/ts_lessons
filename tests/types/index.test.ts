import { describe, expectTypeOf, it } from 'vitest';
import { Log, Memoize, PricingService, serializeArg } from '../../src/index';

describe('decorator typing', () => {
  it('keeps decorated method signatures intact', () => {
    const service = new PricingService();

    expectTypeOf(service.formatInvoice('client-1', [10, 20])).toEqualTypeOf<string>();
    expectTypeOf(service.convertTotal(10, 1.25)).toEqualTypeOf<number>();
    expectTypeOf(service.convertTotal).parameters.toEqualTypeOf<[amount: number, rate: number]>();
    expectTypeOf(service.logs).toEqualTypeOf<string[]>();
  });

  it('types helper functions', () => {
    expectTypeOf(serializeArg('client-1')).toEqualTypeOf<string>();
    expectTypeOf(Log()).toBeFunction();
    expectTypeOf(Memoize()).toBeFunction();
  });
});

// Compile-only checks: nothing here runs during Vitest.
function decoratorContracts(service: PricingService): void {
  // @ts-expect-error the decorated method still takes numbers.
  service.convertTotal('10', 1.25);

  // @ts-expect-error the decorated method still returns a number, not a string.
  const label: string = service.convertTotal(10, 1.25);

  void label;
}

function decorateField(): unknown {
  class FieldTarget {
    // @ts-expect-error @Memoize decorates methods, not fields.
    @Memoize()
    public rate = 1;
  }

  return FieldTarget;
}

void decoratorContracts;
void decorateField;
