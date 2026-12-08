import { expect, expectTypeOf, test } from 'vitest';
import { buildAcademyState, getDeepValue, type AcademyState, type DeepPick, type Paths } from '../../src/index.js';

type CityPath = 'user.profile.address.city';
type LessonsPath = 'user.stats.completedLessons';
type VimModePath = 'featureFlags.editor.vimMode';

const city: DeepPick<AcademyState, CityPath> = 'Minsk';
const completedLessons: DeepPick<AcademyState, LessonsPath> = 22;
const vimMode: DeepPick<AcademyState, VimModePath> = true;
const cityValue: DeepPick<AcademyState, CityPath> = getDeepValue(buildAcademyState(), 'user.profile.address.city');

const validPath: Paths<AcademyState> = 'user.profile.name';
const branchPath: Paths<AcademyState> = 'user.stats';

void city;
void completedLessons;
void vimMode;
void cityValue;
void validPath;
void branchPath;

// Never called: these lines only need to fail type checking.
function wrongPaths() {
  // @ts-expect-error invalid paths must be rejected.
  const invalidPath: Paths<AcademyState> = 'user.profile.country';

  // @ts-expect-error getDeepValue must reject invalid paths.
  getDeepValue(buildAcademyState(), 'featureFlags.editor.theme');

  // @ts-expect-error a path cannot go past a leaf value.
  const pastLeaf: Paths<AcademyState> = 'user.profile.name.first';

  // @ts-expect-error a path cannot end with a dot.
  const trailingDot: Paths<AcademyState> = 'user.';

  return [invalidPath, pastLeaf, trailingDot];
}

test('DeepPick resolves the exact leaf types', () => {
  expectTypeOf<DeepPick<AcademyState, CityPath>>().toEqualTypeOf<string>();
  expectTypeOf<DeepPick<AcademyState, LessonsPath>>().toEqualTypeOf<number>();
  expectTypeOf<DeepPick<AcademyState, VimModePath>>().toEqualTypeOf<boolean>();
});

test('DeepPick resolves branches and rejects unknown paths', () => {
  expectTypeOf<DeepPick<AcademyState, 'user.stats'>>().toEqualTypeOf<{ completedLessons: number }>();
  expectTypeOf<DeepPick<AcademyState, 'user.nope'>>().toBeNever();
  expectTypeOf(wrongPaths).toBeFunction();
});

test('getDeepValue returns the type at the path', () => {
  expectTypeOf(getDeepValue(buildAcademyState(), 'user.stats.completedLessons')).toEqualTypeOf<number>();
  expect(getDeepValue(buildAcademyState(), 'user.stats')).toEqual({ completedLessons: 22 });
});
