import { expect, expectTypeOf, test } from 'vitest';
import { describeUnknownValue, isStudentActive, studentAge, studentName } from '../../src/index';

const studentNameMustBeString: string = studentName;
const studentAgeMustBeNumber: number = studentAge;
const isStudentActiveMustBeBoolean: boolean = isStudentActive;

const describeUnknownValueParametersMustBeUnknown: [unknown] =
  null as unknown as Parameters<typeof describeUnknownValue>;
const describeUnknownValueReturnMustBeString: string = null as unknown as ReturnType<typeof describeUnknownValue>;

void studentNameMustBeString;
void studentAgeMustBeNumber;
void isStudentActiveMustBeBoolean;
void describeUnknownValueParametersMustBeUnknown;
void describeUnknownValueReturnMustBeString;

// Exact types: `any` would pass the assignments above, but not these checks.
expectTypeOf(studentName).toEqualTypeOf<string>();
expectTypeOf(studentAge).toEqualTypeOf<number>();
expectTypeOf(isStudentActive).toEqualTypeOf<boolean>();
expectTypeOf(describeUnknownValue).parameter(0).toBeUnknown();

// @ts-expect-error a string is not a number
const nameAsNumber: number = studentName;
void nameAsNumber;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
