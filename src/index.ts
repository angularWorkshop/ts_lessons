// TODO: the four mapped types below copy T unchanged. Each one should change
// its fields the way its name says.
export type MyPartial<T> = {
  [K in keyof T]: T[K];
};

export type MyRequired<T> = {
  [K in keyof T]: T[K];
};

export type MyReadonly<T> = {
  [K in keyof T]: T[K];
};

export type Nullable<T> = {
  [K in keyof T]: T[K];
};

// TODO: make every field optional at every level of nesting; keep arrays as they are.
export type DeepPartial<T> = T;

export type Profile = {
  id: string;
  nickname?: string;
  stats: {
    score: number;
    tags: string[];
  };
};
