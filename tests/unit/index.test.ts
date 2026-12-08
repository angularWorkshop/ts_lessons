import { describe, expect, it } from 'vitest';
import { PricingService } from '../../src/index';

describe('@Log', () => {
  it('records method calls with serialized arguments', () => {
    const service = new PricingService();

    expect(service.formatInvoice('client-1', [10, 15, 5])).toBe('client-1:30.00');
    expect(service.logs).toEqual(['formatInvoice("client-1", [10,15,5])']);
  });

  it('records every call in order, including an empty amounts list', () => {
    const service = new PricingService();

    expect(service.formatInvoice('client-2', [])).toBe('client-2:0.00');
    service.formatInvoice('client-3', [1.5]);

    expect(service.logs).toEqual(['formatInvoice("client-2", [])', 'formatInvoice("client-3", [1.5])']);
  });
});

describe('@Memoize', () => {
  it('reuses the cached result for identical arguments', () => {
    const service = new PricingService();

    expect(service.convertTotal(10, 1.25)).toBe(12.5);
    expect(service.convertTotal(10, 1.25)).toBe(12.5);
    expect(service.getExchangeLookupCount()).toBe(1);
  });

  it('keeps a separate cache entry for each argument set', () => {
    const service = new PricingService();

    expect(service.convertTotal(20, 1.1)).toBe(22);
    expect(service.convertTotal(25, 1.1)).toBe(27.5);
    expect(service.convertTotal(20, 1.1)).toBe(22);
    expect(service.convertTotal(25, 1.1)).toBe(27.5);

    expect(service.getExchangeLookupCount()).toBe(2);
  });

  it('does not share the cache between instances', () => {
    const firstService = new PricingService();
    const secondService = new PricingService();

    expect(firstService.convertTotal(20, 1.1)).toBe(22);
    expect(firstService.convertTotal(20, 1.1)).toBe(22);
    expect(secondService.convertTotal(20, 1.1)).toBe(22);

    expect(firstService.getExchangeLookupCount()).toBe(1);
    expect(secondService.getExchangeLookupCount()).toBe(1);
  });
});
