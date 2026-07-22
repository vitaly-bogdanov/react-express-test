import type { MemoryStore } from './memory-store.types.js';

/**
 * Создаёт in-memory store с async API (как у БД).
 */
export function createMemoryStore<T>(): MemoryStore<T> {
  const store = new Map<string, T>();

  return {
    async get(id) {
      return store.get(id);
    },
    async set(id, value) {
      store.set(id, value);
    },
    async has(id) {
      return store.has(id);
    },
    async delete(id) {
      return store.delete(id);
    },
    async values() {
      return [...store.values()];
    },
    async entries() {
      return [...store.entries()];
    },
    async clear() {
      store.clear();
    },
    async size() {
      return store.size;
    },
  };
}
