import type { _uint8 } from "./_uint_n/_uint8.mts";
import { _inNumericRange } from "../../../_/_.mts";
import { _mustBeUintN } from "./_uint_n.mts";

export function _isUint8(test: unknown): test is _uint8 {
  return Number.isSafeInteger(test) && _inNumericRange(test as number, 0, 0xFF);
}

export function _assertUint8(
  test: unknown,
  label: string,
): asserts test is _uint8 {
  if (_isUint8(test) !== true) {
    throw _mustBeUintN(8, label);
  }
}
