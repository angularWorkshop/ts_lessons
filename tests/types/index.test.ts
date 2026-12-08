import { expect, expectTypeOf, test } from 'vitest';
import { asDeepReadonly, buildFeatureConfig, type DeepReadonly, type FeatureConfig } from '../../src/index.js';

const readonlyConfig = asDeepReadonly(buildFeatureConfig());
const readonlyShape: DeepReadonly<FeatureConfig> = readonlyConfig;
const initResult: string = readonlyConfig.onInit();

void readonlyShape;
void initResult;

// Never called: the writes below only need to fail type checking.
function tryToChange(config: DeepReadonly<FeatureConfig>) {
  // @ts-expect-error top-level fields must be readonly.
  config.name = 'Changed';

  // @ts-expect-error nested object fields must also become readonly.
  config.flags.beta = false;

  // @ts-expect-error arrays become ReadonlyArray: no push.
  config.owners.push({ id: 'owner-2', contacts: { email: 'owner-2@edutec.dev' } });

  const firstOwner = config.owners[0];
  if (firstOwner) {
    // @ts-expect-error items inside arrays must also become readonly.
    firstOwner.contacts.email = 'changed@edutec.dev';
  }
}

test('DeepReadonly blocks writes at every level', () => {
  expectTypeOf(tryToChange).toBeFunction();
});

test('DeepReadonly keeps functions and primitives as they are', () => {
  expectTypeOf<DeepReadonly<FeatureConfig>['onInit']>().toEqualTypeOf<() => string>();
  expectTypeOf<DeepReadonly<string>>().toEqualTypeOf<string>();
  expectTypeOf<DeepReadonly<number[]>>().toEqualTypeOf<readonly number[]>();
  expect(initResult).toBe('ready');
});
