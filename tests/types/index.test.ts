import { expectTypeOf } from 'vitest';
import {
  formatUserName,
  getUserById,
  getFirstElement,
  createConfig,
  BaseLogger,
  type User,
  type AppConfig,
} from '../../src/index.js';

describe('strict type contracts', () => {
  it('formatUserName accepts User, not any', () => {
    expectTypeOf(formatUserName).parameter(0).not.toBeAny();
    expectTypeOf(formatUserName).parameter(0).toEqualTypeOf<User>();
  });

  it('getUserById always returns a string', () => {
    expectTypeOf(getUserById).returns.toEqualTypeOf<string>();
  });

  it('getFirstElement may return undefined for empty arrays', () => {
    expectTypeOf(getFirstElement).returns.toEqualTypeOf<string | undefined>();
  });

  it('createConfig returns AppConfig', () => {
    expectTypeOf(createConfig).returns.toEqualTypeOf<AppConfig>();
  });

  it('strict flags reject unsafe code', () => {
    // Never called: these lines only need to fail type checking.
    function unsafe() {
      // @ts-expect-error a user without id is not a User
      formatUserName({ name: 'Max' });
      // @ts-expect-error the first element may be undefined
      getFirstElement([]).toUpperCase();
      // @ts-expect-error an optional property cannot be set to undefined explicitly
      const config: AppConfig = { port: 3000, debug: undefined };
      return config;
    }
    expectTypeOf(unsafe).toBeFunction();
  });

  it('overriding a method requires the override keyword', () => {
    class LoudLogger extends BaseLogger {
      // @ts-expect-error log overrides BaseLogger.log without `override`
      log(msg: string): string {
        return msg.toUpperCase();
      }
    }
    expectTypeOf(LoudLogger).toBeConstructibleWith();
  });
});
