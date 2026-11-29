import type { _uint8 } from "../numerics/_/_type/_def/_uint8.mts";
import { _isUint8 } from "../numerics/_/_type/_uint8.mts";

export function isArrayOfUint8(test: unknown): test is Array<_uint8> {
  return Array.isArray(test) && test.every((i) => _isUint8(i));
}
