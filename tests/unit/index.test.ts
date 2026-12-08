import { getTranslation, messages } from '../../src/index';

describe('index signatures exercise', () => {
  it('returns the requested translation when the key exists', () => {
    expect(getTranslation(messages, 'welcome')).toBe('Welcome');
    expect(getTranslation(messages, 'goodbye')).toBe('Goodbye');
  });

  it('returns the fallback message when the key is missing', () => {
    expect(getTranslation(messages, 'unknown')).toBe('Missing translation');
  });

  it('uses the fallback of the dictionary it was given', () => {
    const russian = { defaultLocale: 'ru', fallbackMessage: 'Нет перевода', welcome: 'Привет' };
    expect(getTranslation(russian, 'goodbye')).toBe('Нет перевода');
    expect(getTranslation(russian, 'welcome')).toBe('Привет');
  });

  it('returns an empty translation as is', () => {
    const withEmpty = { defaultLocale: 'en', fallbackMessage: 'Missing translation', title: '' };
    expect(getTranslation(withEmpty, 'title')).toBe('');
  });
});
