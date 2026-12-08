import { describeUnknownValue, isStudentActive, studentAge, studentName } from '../../src/index';

describe('typed variables exercise', () => {
  it('keeps the primitive variables in the expected shape', () => {
    expect(studentName).toBe('Max');
    expect(studentAge).toBe(28);
    expect(isStudentActive).toBe(true);
  });

  it('describes strings, including an empty one', () => {
    expect(describeUnknownValue('TypeScript')).toBe('String: TypeScript');
    expect(describeUnknownValue('')).toBe('String: ');
  });

  it('describes numbers, including 0 and NaN', () => {
    expect(describeUnknownValue(42)).toBe('Number: 42');
    expect(describeUnknownValue(0)).toBe('Number: 0');
    expect(describeUnknownValue(Number.NaN)).toBe('Number: NaN');
  });

  it('describes both boolean values', () => {
    expect(describeUnknownValue(true)).toBe('Boolean: true');
    expect(describeUnknownValue(false)).toBe('Boolean: false');
  });

  it('returns a fallback for unsupported values', () => {
    expect(describeUnknownValue(null)).toBe('Unsupported value');
    expect(describeUnknownValue(undefined)).toBe('Unsupported value');
    expect(describeUnknownValue({})).toBe('Unsupported value');
    expect(describeUnknownValue(['Max'])).toBe('Unsupported value');
  });
});
