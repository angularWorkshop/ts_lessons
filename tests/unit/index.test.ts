import { describe, expect, it } from 'vitest';
import { getUserWelcomeLabel, validateUserApiResponse } from '../../src/index';

const validPayload = {
  id: 'user-1',
  email: 'max@example.com',
  role: 'admin',
  profile: {
    displayName: 'Max',
    newsletter: true,
  },
};

describe('validateUserApiResponse', () => {
  it('accepts a valid payload and rejects the same payload with a bad email', () => {
    const valid = validateUserApiResponse(validPayload);
    const badEmail = validateUserApiResponse({ ...validPayload, email: 'not-an-email' });

    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.profile.displayName).toBe('Max');
      expect(valid.data.role).toBe('admin');
    }
    expect(badEmail.success).toBe(false);
  });

  it('points the issue at the email field', () => {
    const result = validateUserApiResponse({ ...validPayload, email: 'max.example.com' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.path)).toEqual([['email']]);
    }
  });

  it('reports every broken field, not only the first one', () => {
    const result = validateUserApiResponse({
      ...validPayload,
      email: 'broken',
      profile: { displayName: 'Max', newsletter: 'yes' },
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.path)).toEqual([
        ['email'],
        ['profile', 'newsletter'],
      ]);
    }
  });
});

describe('getUserWelcomeLabel', () => {
  it('builds a label for valid data and returns null for a bad email', () => {
    expect(getUserWelcomeLabel({ ...validPayload, role: 'editor' })).toBe('Max (editor)');
    expect(getUserWelcomeLabel({ ...validPayload, email: 'broken-email' })).toBeNull();
  });

  it('returns null instead of throwing for input that is not an object', () => {
    expect(getUserWelcomeLabel(null)).toBeNull();
    expect(getUserWelcomeLabel('{"id":"user-1"}')).toBeNull();
  });
});
