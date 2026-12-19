import { describe, expect, it } from 'vitest';
import { Cache } from './pokecache.js';

describe.each([
  {
    key: 'myKey',
    val: [1, 2, 3],
    expected: [1, 2, 3],
  },
  {
    key: 'myKey',
    val: ['one', 'two', 'three'],
    expected: ['one', 'two', 'three'],
  },
  {
    key: 'myKey',
    val: [],
    expected: [],
  },
])('<$key, $val>', ({ key, val, expected }) => {
  it(`Expected ${expected}`, () => {
    const cache = new Cache();
    cache.add(key, val);
    const cachedValue = cache.get(key);
    expect(cachedValue).toEqual(expected);
  });
});

it('returns undefined when the key does not exist', () => {
  const cache = new Cache();
  const key = 'nonexistent';
  expect(cache.get(key)).toEqual(undefined);
});

it('replaces the existing value', () => {
  const cache = new Cache();
  const key = 'key';
  cache.add(key, 'hello');
  cache.add(key, 'hello world');
  expect(cache.get(key)).toEqual('hello world');
});

it('multiple keys and values can coexist', () => {
  const cache = new Cache();
  const key1 = 'key1';
  const key2 = 'key2';
  cache.add(key1, 'hello');
  cache.add(key2, 'hello world');
  expect(cache.get(key1)).toEqual('hello');
  expect(cache.get(key2)).toEqual('hello world');
});
