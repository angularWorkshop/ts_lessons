import { describe, expectTypeOf, it } from 'vitest';
import type { z } from 'zod';
import { createEnv, envSchema, parseEnv, type AppEnv, type EnvSource } from '../../src/index';

describe('env typing', () => {
  it('exposes a typed env object', () => {
    const source: EnvSource = {
      DATABASE_URL: 'https://db.example.com',
      PORT: '3000',
      NODE_ENV: 'test',
      ENABLE_CACHE: 'true',
    };

    expectTypeOf(createEnv(source)).toEqualTypeOf<AppEnv>();
  });

  it('types the exported helpers and schema', () => {
    expectTypeOf(envSchema).toBeObject();
    expectTypeOf(parseEnv).returns.toEqualTypeOf<AppEnv>();
  });

  it('infers AppEnv from the schema output', () => {
    expectTypeOf<z.infer<typeof envSchema>>().toEqualTypeOf<AppEnv>();
  });
});

// Compile-only checks: nothing here runs during Vitest.
function envContracts(env: AppEnv): void {
  // @ts-expect-error PORT is a number after parsing.
  const port: string = env.PORT;

  // @ts-expect-error ENABLE_CACHE is a boolean, not the string 'true'.
  const cacheFlag: 'true' | 'false' = env.ENABLE_CACHE;

  void port;
  void cacheFlag;
}

void envContracts;
