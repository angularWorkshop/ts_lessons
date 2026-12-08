export type ServiceState = {
  user: string;
  course: string;
  isOnline: boolean;
};

// TODO: the getters keep the original property names. Each key K should become
// get + K with the first letter in upper case.
export type GetterTypes<T> = {
  [K in keyof T]: () => T[K];
};

export const getters: GetterTypes<ServiceState> = {
  user: () => 'Max',
  course: () => 'TypeScript',
  isOnline: () => true,
};
