import type { PrimitiveValue } from './primitive-value.ts';

export function isPrimitiveValue(input: unknown): input is PrimitiveValue {
  return (
    typeof input === 'boolean' ||
    typeof input === 'number' ||
    typeof input === 'bigint' ||
    typeof input === 'string' ||
    input === null ||
    input === undefined
  );
}
