import { describe, expectTypeOf, it } from 'vitest';
import {
  MinLength,
  RegistrationForm,
  Required,
  getValidationMetadata,
  type ValidationRule,
  validate,
} from '../../src/index';

describe('validation typing', () => {
  it('keeps form properties strongly typed', () => {
    const form = new RegistrationForm();

    expectTypeOf(form.email).toEqualTypeOf<string>();
    expectTypeOf(form.password).toEqualTypeOf<string>();
    expectTypeOf(form.displayName).toEqualTypeOf<string>();
  });

  it('types decorators and helpers', () => {
    expectTypeOf(Required).toBeFunction();
    expectTypeOf(MinLength(8)).toBeFunction();
    expectTypeOf(validate(new RegistrationForm())).toEqualTypeOf<string[]>();
    expectTypeOf(getValidationMetadata(RegistrationForm.prototype)).toEqualTypeOf<
      Record<string, ValidationRule[]>
    >();
  });
});

// Compile-only checks: nothing here runs during Vitest.
function validationContracts(): void {
  // @ts-expect-error the minimum length is a number.
  MinLength('8');

  // @ts-expect-error validate works with objects only.
  validate('max@example.com');

  // @ts-expect-error a minLength rule always carries its value.
  const rule: ValidationRule = { type: 'minLength' };

  void rule;
}

void validationContracts;
