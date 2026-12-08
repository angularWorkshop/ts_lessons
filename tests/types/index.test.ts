import { expect, expectTypeOf, test } from 'vitest';
import { logMessage, throwError } from '../../src/index';

const throwErrorParametersMustBeString: [string] = null as unknown as Parameters<typeof throwError>;
const throwErrorReturnMustBeNever: never = null as unknown as ReturnType<typeof throwError>;

const logMessageParametersMustBeString: [string] = null as unknown as Parameters<typeof logMessage>;
const logMessageReturnMustBeVoid: void = null as unknown as ReturnType<typeof logMessage>;

void throwErrorParametersMustBeString;
void throwErrorReturnMustBeNever;
void logMessageParametersMustBeString;
void logMessageReturnMustBeVoid;

expectTypeOf(throwError).returns.toBeNever();
expectTypeOf(logMessage).returns.toEqualTypeOf<void>();

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error the logger gives nothing back to store
  const saved: string = logMessage('Saved');
  void saved;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
