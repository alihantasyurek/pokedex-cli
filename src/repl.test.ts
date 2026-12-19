import { cleanInput } from './repl.js';
import { describe, expect, it } from 'vitest';

describe.each([
  {
    input: '  hello  world  ',
    expected: ['hello', 'world'],
  },
  {
    input: '   xd    xd    ',
    expected: ['xd', 'xd'],
  },
  {
    input: ' i hecking love             ts',
    expected: ['i', 'hecking', 'love', 'ts'],
  },
  {
    input: '',
    expected: [''],
  },
])('cleanInput($input)', ({ input, expected }) => {
  it(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toEqual(expected);
  });
});
