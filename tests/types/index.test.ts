import { expect, expectTypeOf, test } from 'vitest';
import { appConfig, type AppConfig } from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  const configMatchesContract: AppConfig = appConfig;
  void configMatchesContract;

  expectTypeOf(appConfig).toEqualTypeOf<{
    readonly apiUrl: 'https://api.edutec.work';
    readonly theme: 'dark';
    readonly retryCount: 3;
  }>();
  expectTypeOf(appConfig.theme).toEqualTypeOf<'dark'>();
  expectTypeOf(appConfig.apiUrl).toEqualTypeOf<'https://api.edutec.work'>();

  // @ts-expect-error the theme stays the literal 'dark', so 'light' cannot come out of it.
  const lightTheme: 'light' = appConfig.theme;
  void lightTheme;

  // @ts-expect-error config values are read-only.
  appConfig.retryCount = 5;
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
