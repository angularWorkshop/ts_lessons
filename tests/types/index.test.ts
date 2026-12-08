import { expect, expectTypeOf, test } from 'vitest';
import {
  type DeepPartial,
  type MyPartial,
  type MyReadonly,
  type MyRequired,
  type Nullable,
  type Profile,
} from '../../src/index';

// Compile-only checks: this function is never called, so nothing here runs in Vitest.
function typeContracts(readonlyProfile: MyReadonly<Profile>) {
  expectTypeOf<MyPartial<Profile>>().toEqualTypeOf<Partial<Profile>>();
  expectTypeOf<MyRequired<Profile>>().toEqualTypeOf<Required<Profile>>();
  expectTypeOf<MyReadonly<Profile>>().toEqualTypeOf<Readonly<Profile>>();
  expectTypeOf<Nullable<Profile>>().toEqualTypeOf<{
    id: string | null;
    nickname?: string | null;
    stats: { score: number; tags: string[] } | null;
  }>();
  expectTypeOf<DeepPartial<Profile>>().toEqualTypeOf<{
    id?: string;
    nickname?: string;
    stats?: { score?: number; tags?: string[] };
  }>();
  expectTypeOf<DeepPartial<string[]>>().toEqualTypeOf<string[]>();

  const partialProfile: MyPartial<Profile> = {};
  const deepPartialProfile: DeepPartial<Profile> = { stats: { score: 10 } };
  void partialProfile;
  void deepPartialProfile;

  // @ts-expect-error MyRequired makes nickname required too.
  const withoutNickname: MyRequired<Profile> = {
    id: 'profile-1',
    stats: { score: 10, tags: ['ts'] },
  };
  void withoutNickname;

  // @ts-expect-error readonly properties must not be writable.
  readonlyProfile.id = 'new-id';
}
void typeContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
