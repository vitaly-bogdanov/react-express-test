import { beforeEach, describe, expect, test } from '@jest/globals';

import { createMemoryStore } from './memory-store.service.js';

describe('memory-store', () => {
  const store = createMemoryStore<{ name: string }>();

  beforeEach(async () => {
    await store.clear();
  });

  test('set and get value by id', async () => {
    await store.set('1', { name: 'one' });

    expect(await store.get('1')).toEqual({ name: 'one' });
    expect(await store.has('1')).toBe(true);
    expect(await store.size()).toBe(1);
  });

  test('returns undefined for missing id', async () => {
    expect(await store.get('missing')).toBeUndefined();
    expect(await store.has('missing')).toBe(false);
  });

  test('delete removes value', async () => {
    await store.set('1', { name: 'one' });

    expect(await store.delete('1')).toBe(true);
    expect(await store.has('1')).toBe(false);
    expect(await store.delete('1')).toBe(false);
  });

  test('values and entries return snapshots', async () => {
    await store.set('1', { name: 'one' });
    await store.set('2', { name: 'two' });

    expect(await store.values()).toEqual([{ name: 'one' }, { name: 'two' }]);
    expect(await store.entries()).toEqual([
      ['1', { name: 'one' }],
      ['2', { name: 'two' }],
    ]);
  });

  test('clear removes all values', async () => {
    await store.set('1', { name: 'one' });
    await store.set('2', { name: 'two' });

    await store.clear();

    expect(await store.size()).toBe(0);
    expect(await store.values()).toEqual([]);
  });
});
