import { getResponseSummary, isSuccess } from '../../src/index';

describe('api response guards exercise', () => {
  it('returns a loaded summary for successful responses', () => {
    expect(
      getResponseSummary({
        status: 'success',
        data: [
          { id: 1, name: 'Max' },
          { id: 2, name: 'Anna' },
        ],
      }),
    ).toBe('Loaded 2 users');
  });

  it('counts zero users for an empty successful response', () => {
    expect(getResponseSummary({ status: 'success', data: [] })).toBe('Loaded 0 users');
  });

  it('returns an error summary for failed responses', () => {
    expect(getResponseSummary({ status: 'error', error: 'Unauthorized' })).toBe('Error: Unauthorized');
  });

  it('returns true for a successful response', () => {
    expect(isSuccess({ status: 'success', data: [{ id: 1, name: 'Max' }] })).toBe(true);
  });

  it('returns false for a failed response', () => {
    expect(isSuccess({ status: 'error', error: 'Forbidden' })).toBe(false);
  });
});
