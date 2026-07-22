export type MemoryStore<T> = {
  get: (id: string) => Promise<T | undefined>;
  set: (id: string, value: T) => Promise<void>;
  has: (id: string) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  values: () => Promise<T[]>;
  entries: () => Promise<Array<[string, T]>>;
  clear: () => Promise<void>;
  size: () => Promise<number>;
};
