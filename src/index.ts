export type SuccessResponse = {
  status: 'success';
  data: readonly { id: number; name: string }[];
};

export type ErrorResponse = {
  status: 'error';
  error: string;
};

export type ApiResponse = SuccessResponse | ErrorResponse;

// TODO: make the result type tell the compiler which variant passed the check
export function isSuccess(response: ApiResponse): boolean {
  throw new Error('isSuccess is not implemented yet');
}

export function getResponseSummary(response: ApiResponse): string {
  // TODO: narrow the response first, then read the fields of that variant
  return response.status;
}
