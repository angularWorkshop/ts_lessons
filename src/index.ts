export function throwError(message: string): Error {
  // TODO: report the problem right here instead of handing it back to the caller
  return new Error(message);
}

export function logMessage(message: string): string {
  // TODO: this logger only prints; callers should get nothing back
  return message;
}
