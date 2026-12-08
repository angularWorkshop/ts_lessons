import { describe, expect, it } from 'vitest';
import { MinLength, RegistrationForm, getValidationMetadata, validate } from '../../src/index';

describe('validate(instance)', () => {
  it('reports required and min-length violations', () => {
    const form = new RegistrationForm({
      email: '',
      password: '123',
      displayName: 'A',
    });

    expect(validate(form)).toEqual([
      'email is required',
      'password must be at least 8 characters',
      'displayName must be at least 2 characters',
    ]);
  });

  it('reports both rules for an empty field with @Required and @MinLength', () => {
    expect(validate(new RegistrationForm())).toEqual([
      'email is required',
      'password is required',
      'password must be at least 8 characters',
      'displayName must be at least 2 characters',
    ]);
  });

  it('accepts a value of exactly the minimum length and rejects one character less', () => {
    const exact = new RegistrationForm({
      email: 'max@example.com',
      password: '12345678',
      displayName: 'Mx',
    });
    const short = new RegistrationForm({
      email: 'max@example.com',
      password: '1234567',
      displayName: 'Mx',
    });

    expect(validate(exact)).toEqual([]);
    expect(validate(short)).toEqual(['password must be at least 8 characters']);
  });

  it('uses the length passed to @MinLength in another class', () => {
    class NicknameForm {
      @MinLength(3)
      public nickname = 'ab';
    }

    expect(validate(new NicknameForm())).toEqual(['nickname must be at least 3 characters']);
  });
});

describe('validation metadata', () => {
  it('stores rules by property name', () => {
    expect(getValidationMetadata(RegistrationForm.prototype)).toEqual({
      email: [{ type: 'required' }],
      password: [
        { type: 'required' },
        { type: 'minLength', value: 8 },
      ],
      displayName: [{ type: 'minLength', value: 2 }],
    });
  });
});
