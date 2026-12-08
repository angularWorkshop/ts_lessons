import { expect, expectTypeOf, test } from 'vitest';
import {
  buildSession,
  logAction,
  type CourseMeta,
  type Session,
} from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts() {
  expectTypeOf<Session>().toEqualTypeOf<{
    userId: string;
    role: 'student' | 'mentor';
    createdAt: Date;
  }>();
  expectTypeOf<CourseMeta>().toEqualTypeOf<{ title: string; lessons: number }>();
  expectTypeOf(logAction).parameter(0).toEqualTypeOf<[string, number]>();

  const session: Session = buildSession('user-1', 'mentor');
  void session;

  const adminSession: Session = {
    userId: 'user-1',
    // @ts-expect-error role comes from buildSession: only 'student' or 'mentor'.
    role: 'admin',
    createdAt: new Date(),
  };
  const stringDateSession: Session = {
    userId: 'user-1',
    role: 'student',
    // @ts-expect-error createdAt is a Date, as buildSession returns it.
    createdAt: '2026-01-01',
  };
  void adminSession;
  void stringDateSession;

  // @ts-expect-error wrapper args must come from Parameters<typeof runAction>.
  logAction(['publish']);
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
