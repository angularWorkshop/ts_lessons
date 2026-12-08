// TODO: right now this type gives back T as is, even when T is a Promise.
export type UnwrapPromise<T> = T;

// TODO: the declared result does not match what await gives back for a promise.
export async function resolveValue<T>(value: T): Promise<T> {
  return value;
}
