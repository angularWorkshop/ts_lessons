import { describe, expect, it, vi } from 'vitest';
import { err, getUserNameUppercase, ok, parseJsonResult } from '../../src/index.js';

describe('Result factories', () => {
  it('matches ok values with the ok handler', () => {
    expect(ok(2).match({ ok: (value) => value * 2, err: () => 0 })).toBe(4);
  });

  it('matches err values with the err handler', () => {
    expect(err('boom').match({ ok: () => 'ok', err: (error) => error })).toBe('boom');
  });
});

describe('map and mapErr', () => {
  it('map transforms the value of an ok result', () => {
    expect(ok(2).map((value) => value + 1).match({ ok: (value) => value, err: () => 0 })).toBe(3);
  });

  it('map skips the callback on an err result and keeps the error', () => {
    const fn = vi.fn((value: number) => value + 1);
    const result = err('boom').map(fn);

    expect(fn).not.toHaveBeenCalled();
    expect(result.match({ ok: () => 'ok', err: (error) => error })).toBe('boom');
  });

  it('mapErr transforms the error of an err result', () => {
    expect(
      err('boom')
        .mapErr((error) => error.length)
        .match({ ok: () => 0, err: (error) => error }),
    ).toBe(4);
  });

  it('mapErr skips the callback on an ok result and keeps the value', () => {
    const fn = vi.fn((error: string) => error.length);
    const result = ok(7).mapErr(fn);

    expect(fn).not.toHaveBeenCalled();
    expect(result.match({ ok: (value) => value, err: () => 0 })).toBe(7);
  });
});

describe('parseJsonResult', () => {
  it('returns ok for valid JSON', () => {
    const result = parseJsonResult('{"id":"user-1","name":"Max"}');

    expect(result.match({ ok: (value) => value, err: () => null })).toEqual({
      id: 'user-1',
      name: 'Max',
    });
  });

  it('returns err with "Invalid JSON" instead of throwing', () => {
    expect(parseJsonResult('{broken').match({ ok: () => 'ok', err: (error) => error })).toBe(
      'Invalid JSON',
    );
  });
});

describe('getUserNameUppercase', () => {
  it('returns the uppercased name for a valid payload', () => {
    expect(
      getUserNameUppercase('{"id":"user-1","name":"Max"}').match({
        ok: (value) => value,
        err: (error) => error,
      }),
    ).toBe('MAX');
  });

  it('passes "Invalid JSON" through the chain without throwing', () => {
    expect(
      getUserNameUppercase('not json').match({
        ok: () => 'ok',
        err: (error) => `error: ${error}`,
      }),
    ).toBe('error: Invalid JSON');
  });
});
