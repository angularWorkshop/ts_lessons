import { expect, expectTypeOf, test } from 'vitest';
import {
  getResponseSummary,
  isSuccess,
  type ApiResponse,
  type ErrorResponse,
  type SuccessResponse,
} from '../../src/index';

const isSuccessMustBeTypeGuard: (response: ApiResponse) => response is SuccessResponse = isSuccess;
const summaryMustReturnString: string = getResponseSummary({ status: 'error', error: 'Forbidden' });

void isSuccessMustBeTypeGuard;
void summaryMustReturnString;

// Never called: only the compiler reads these lines.
function narrowingContracts(response: ApiResponse) {
  if (isSuccess(response)) {
    expectTypeOf(response).toEqualTypeOf<SuccessResponse>();
    expectTypeOf(response.data).toEqualTypeOf<readonly { id: number; name: string }[]>();
    // @ts-expect-error a successful response has no error field
    void response.error;
  } else {
    expectTypeOf(response).toEqualTypeOf<ErrorResponse>();
    expectTypeOf(response.error).toEqualTypeOf<string>();
  }
}

void narrowingContracts;

test('type contracts compile', () => {
  expect(true).toBe(true);
});
