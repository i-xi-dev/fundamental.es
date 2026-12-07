import type { _finite } from "../_/_type_ext/_def/_defs.mts";
import { _isBigInteger } from "../../_/_type/_bigint.mts";
import { _isNumber } from "../../_/_type/_number.mts";
import {
  _isSafeInteger,
  _mustBeSafeInteger,
} from "../_/_type_ext/_safe_int.mts";
import { _mustBeUintN } from "../_/_type/_uint_n.mts";

// numeric -----------------------------------------------------------

export function _isNonNegative(value: _finite | bigint): boolean {
  return (_isNumber(value) || _isBigInteger(value)) && (value >= 0);
}

// bigint ------------------------------------------------------------

export function _minBigIntOf(...values: bigint[]): bigint {
  let min = values[0];
  let value: bigint;
  for (let i = 1; i < values.length; i++) {
    value = values[i];

    if (value < min) {
      min = value;
    }
  }
  return min;
}

export function _maxBigIntOf(...values: bigint[]): bigint {
  let max = values[0];
  let value: bigint;
  for (let i = 1; i < values.length; i++) {
    value = values[i];

    if (value > max) {
      max = value;
    }
  }
  return max;
}

export function _clampBigInt<T extends bigint>(
  value: bigint,
  min: T,
  max: T,
): T {
  return _minBigIntOf(_maxBigIntOf(value, min), max) as T;
}
