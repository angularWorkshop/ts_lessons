import { expect, test } from 'vitest';
import { getTranslation, messages, type TranslationDictionary } from '../../src/index';

type ExpectedDictionary = {
  defaultLocale: string;
  fallbackMessage: string;
  [key: string]: string;
};

const messagesMustMatchExpectedShape: ExpectedDictionary = messages;
const getTranslationParametersMustBeTyped: [ExpectedDictionary, string] =
  null as unknown as Parameters<typeof getTranslation>;
const getTranslationReturnMustBeString: string = null as unknown as ReturnType<typeof getTranslation>;

void messagesMustMatchExpectedShape;
void getTranslationParametersMustBeTyped;
void getTranslationReturnMustBeString;

const withNumber: TranslationDictionary = {
  defaultLocale: 'en',
  fallbackMessage: 'Missing translation',
  // @ts-expect-error every translation is a string
  itemsPerPage: 20,
};
void withNumber;

// @ts-expect-error a dictionary must have its own fallbackMessage
const withoutFallback: TranslationDictionary = {
  defaultLocale: 'en',
  welcome: 'Welcome',
};
void withoutFallback;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
