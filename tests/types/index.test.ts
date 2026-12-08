import { expect, expectTypeOf, test } from 'vitest';
import { type AppConfig, type ConfigKey, validateConfig } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts(config: AppConfig) {
  expectTypeOf<ConfigKey>().toEqualTypeOf<'apiUrl' | 'timeout' | 'debug'>();
  expectTypeOf<AppConfig>().toEqualTypeOf<
    Record<'apiUrl' | 'timeout' | 'debug', string | number | boolean>
  >();
  expectTypeOf(validateConfig).returns.toEqualTypeOf<boolean>();

  const validConfig: AppConfig = {
    apiUrl: 'https://api.edutec.work',
    timeout: 5000,
    debug: false,
  };
  void validConfig;

  // @ts-expect-error config must require all known keys.
  const missingConfigKey: AppConfig = {
    apiUrl: 'https://api.edutec.work',
    timeout: 5000,
  };
  void missingConfigKey;

  const invalidExtraKey: AppConfig = {
    apiUrl: 'https://api.edutec.work',
    timeout: 5000,
    debug: false,
    // @ts-expect-error extra keys must be rejected.
    mode: 'test',
  };
  void invalidExtraKey;

  // @ts-expect-error unknown keys cannot be read.
  void config.port;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
