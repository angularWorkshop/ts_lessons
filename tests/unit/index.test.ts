import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { createEnv, parseEnv, type EnvSource } from '../../src/index';

const validSource: EnvSource = {
  DATABASE_URL: 'https://db.example.com',
  PORT: '3000',
  NODE_ENV: 'production',
  ENABLE_CACHE: 'true',
};

describe('parseEnv', () => {
  it('parses and transforms a valid env source', () => {
    expect(parseEnv(validSource)).toEqual({
      DATABASE_URL: 'https://db.example.com',
      PORT: 3000,
      NODE_ENV: 'production',
      ENABLE_CACHE: true,
    });
  });

  it('throws a ZodError when DATABASE_URL is not a URL', () => {
    expect(() => parseEnv({ ...validSource, DATABASE_URL: 'not-a-url' })).toThrow(ZodError);
  });

  it('throws a ZodError when PORT is not a positive integer', () => {
    expect(() => parseEnv({ ...validSource, PORT: 'abc' })).toThrow(ZodError);
    expect(() => parseEnv({ ...validSource, PORT: '-1' })).toThrow(ZodError);
    expect(() => parseEnv({ ...validSource, PORT: '3000.5' })).toThrow(ZodError);
  });

  it('throws a ZodError for a missing variable or a flag other than "true"/"false"', () => {
    expect(() => parseEnv({ ...validSource, PORT: undefined })).toThrow(ZodError);
    expect(() => parseEnv({ ...validSource, ENABLE_CACHE: 'yes' })).toThrow(ZodError);
  });
});

describe('createEnv', () => {
  it('returns the fully typed env object', () => {
    expect(
      createEnv({
        DATABASE_URL: 'https://db.example.com',
        PORT: '8080',
        NODE_ENV: 'development',
        ENABLE_CACHE: 'false',
      }),
    ).toEqual({
      DATABASE_URL: 'https://db.example.com',
      PORT: 8080,
      NODE_ENV: 'development',
      ENABLE_CACHE: false,
    });
  });
});
