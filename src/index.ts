import { z } from 'zod';

export const userApiResponseSchema = z.object({
  id: z.string(),
  // TODO: any string passes here, even one that is not an email address.
  email: z.string(),
  role: z.enum(['admin', 'editor', 'viewer']),
  profile: z.object({
    displayName: z.string(),
    newsletter: z.boolean(),
  }),
});

export type UserApiResponse = z.infer<typeof userApiResponseSchema>;

export type UserApiValidationResult = ReturnType<typeof userApiResponseSchema.safeParse>;

export function validateUserApiResponse(input: unknown): UserApiValidationResult {
  return userApiResponseSchema.safeParse(input);
}

export function getUserWelcomeLabel(input: unknown): string | null {
  const parsed = validateUserApiResponse(input);
  // TODO: the cast hides failed validation; check the result before reading the data.
  const user = (parsed as { data: UserApiResponse }).data;

  return `${user.profile.displayName} (${user.role})`;
}
