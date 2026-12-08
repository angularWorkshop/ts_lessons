import { describe, expectTypeOf, it } from 'vitest';
import {
  getUserWelcomeLabel,
  userApiResponseSchema,
  validateUserApiResponse,
  type UserApiResponse,
  type UserApiValidationResult,
} from '../../src/index';

describe('zod type inference', () => {
  it('infers the API payload type from the schema', () => {
    const example: UserApiResponse = {
      id: 'user-1',
      email: 'max@example.com',
      role: 'viewer',
      profile: {
        displayName: 'Max',
        newsletter: true,
      },
    };

    expectTypeOf(example).toEqualTypeOf<UserApiResponse>();
    expectTypeOf(example.role).toEqualTypeOf<'admin' | 'editor' | 'viewer'>();
    expectTypeOf(example.profile.newsletter).toEqualTypeOf<boolean>();
  });

  it('types validation helpers correctly', () => {
    expectTypeOf(userApiResponseSchema).toBeObject();
    expectTypeOf(validateUserApiResponse({})).toEqualTypeOf<UserApiValidationResult>();
    expectTypeOf(validateUserApiResponse).parameters.toEqualTypeOf<[input: unknown]>();
    expectTypeOf(getUserWelcomeLabel).returns.toEqualTypeOf<string | null>();
  });
});

// Compile-only checks: nothing here runs during Vitest.
function schemaContracts(input: unknown): void {
  const wrongRole: UserApiResponse = {
    id: 'user-1',
    email: 'max@example.com',
    // @ts-expect-error the role comes from the enum in the schema.
    role: 'super-admin',
    profile: { displayName: 'Max', newsletter: true },
  };

  const result = validateUserApiResponse(input);
  // @ts-expect-error data may be missing until success is checked.
  const role: string = result.data.role;

  void wrongRole;
  void role;
}

void schemaContracts;
