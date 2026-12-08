export interface TranslationDictionary {
  defaultLocale: string;
  [key: string]: string | number;
}

export const messages: TranslationDictionary = {
  defaultLocale: 'en',
  fallbackMessage: 'Missing translation',
  welcome: 'Welcome',
  goodbye: 'Goodbye',
};

export function getTranslation(dictionary: TranslationDictionary, key: string): string {
  // TODO: look the key up in the dictionary; when there is no such key, answer with the dictionary's own fallback
  return dictionary.defaultLocale;
}
