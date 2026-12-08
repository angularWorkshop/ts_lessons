import { validateConfig, type AppConfig } from '../../src/index';

const validConfig: AppConfig = {
  apiUrl: 'https://api.edutec.work',
  timeout: 5000,
  debug: false,
};

describe('validateConfig', () => {
  it('accepts a valid config and rejects an empty apiUrl', () => {
    expect(validateConfig(validConfig)).toBe(true);
    expect(validateConfig({ ...validConfig, apiUrl: '' })).toBe(false);
  });

  it('accepts timeout 0 and rejects a negative timeout', () => {
    expect(validateConfig({ ...validConfig, timeout: 0 })).toBe(true);
    expect(validateConfig({ ...validConfig, timeout: -1 })).toBe(false);
  });

  it('rejects a value of the wrong kind for each key', () => {
    expect(validateConfig({ ...validConfig, apiUrl: 42 })).toBe(false);
    expect(validateConfig({ ...validConfig, timeout: '5000' })).toBe(false);
    expect(validateConfig({ ...validConfig, debug: 'false' })).toBe(false);
  });
});
