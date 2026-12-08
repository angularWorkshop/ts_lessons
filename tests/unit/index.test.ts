import { logMessage, throwError } from '../../src/index';

describe('never and void exercise', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('throws an Error with the provided message', () => {
    expect(() => throwError('Boom')).toThrowError(new Error('Boom'));
  });

  it('throws even for an empty message', () => {
    expect(() => throwError('')).toThrowError(Error);
  });

  it('prints the message to the console once', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    logMessage('Saved');
    expect(log).toHaveBeenCalledTimes(1);
    expect(log).toHaveBeenCalledWith('Saved');
  });

  it('returns undefined from the logger', () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    expect(logMessage('Saved')).toBeUndefined();
  });
});
