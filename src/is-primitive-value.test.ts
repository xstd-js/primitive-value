import { describe, expect, test } from 'vitest';
import { isPrimitiveValue } from './is-primitive-value.ts';

describe('isPrimitiveValue', () => {
  test('a boolean is a primitive value', () => {
    expect(isPrimitiveValue(true)).toBe(true);
    expect(isPrimitiveValue(false)).toBe(true);
  });

  test('a number is a primitive value', () => {
    expect(isPrimitiveValue(1)).toBe(true);
    expect(isPrimitiveValue(-1)).toBe(true);
  });

  test('a bigint is a primitive value', () => {
    expect(isPrimitiveValue(1n)).toBe(true);
    expect(isPrimitiveValue(-1n)).toBe(true);
  });

  test('a string is a primitive value', () => {
    expect(isPrimitiveValue('abc')).toBe(true);
  });

  test('null is a primitive value', () => {
    expect(isPrimitiveValue(null)).toBe(true);
  });

  test('undefined is a primitive value', () => {
    expect(isPrimitiveValue(undefined)).toBe(true);
  });

  test('an object is  not a primitive value', () => {
    expect(isPrimitiveValue({})).toBe(false);
  });

  test('a Set is  not a primitive value', () => {
    expect(isPrimitiveValue(new Set())).toBe(false);
  });
});
