import { expect, test } from 'vitest';
import { greet, greetAll } from '../../src/index';

// These assignments surface direct TypeScript mismatch errors while the signatures are wrong.
const greetParametersMustBeString: [string] = null as unknown as Parameters<typeof greet>;
const greetReturnMustBeString: string = null as unknown as ReturnType<typeof greet>;

const greetAllParametersMustBeReadonlyStringArray: [readonly string[]] = null as unknown as Parameters<typeof greetAll>;
const greetAllReturnMustBeStringArray: string[] = null as unknown as ReturnType<typeof greetAll>;

void greetParametersMustBeString;
void greetReturnMustBeString;
void greetAllParametersMustBeReadonlyStringArray;
void greetAllReturnMustBeStringArray;

// Compile-time only: this function is never called.
function compileTimeChecks(): void {
  // @ts-expect-error greet accepts only a string
  greet(42);

  // @ts-expect-error greetAll accepts only strings
  greetAll(['Max', 7]);

  // A readonly list must be accepted: greetAll promises not to change it.
  const team: readonly string[] = ['Max', 'Anna'];
  const greetings: string[] = greetAll(team);
  void greetings;
}

void compileTimeChecks;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
