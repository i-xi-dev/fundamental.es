export type { _BigIntegerRange as BigIntegerRange } from "./_/_type/_closed_range/_big_int_range.mts";

export type { _SafeIntegerRange as SafeIntegerRange } from "./_/_type/_closed_range/_safe_int_range.mts";

export { _Radix as Radix } from "./_/_enum/_radix.mts";

export { _RoundingMode as RoundingMode } from "./_/_enum/_rounding_mode.mts";

export {
  _assertBigIntegerRange as assertBigIntegerRange,
  _isBigIntegerRange as isBigIntegerRange,
} from "./_/_type/_big_int_range.mts";

export {
  _assertFinite as assertFinite,
  _isFinite as isFinite,
} from "./_/_type_ext/_finite.mts";

export {
  _assertSafeInteger as assertSafeInteger,
  _isSafeInteger as isSafeInteger,
} from "./_/_type_ext/_safe_int.mts";

export {
  _assertSafeIntegerRange as assertSafeIntegerRange,
  _isSafeIntegerRange as isSafeIntegerRange,
} from "./_/_type/_safe_int_range.mts";

export { _isNonNegative as isNonNegative } from "./_/_.mts";

import { _clampBigInteger } from "./_big_int/_func.mts";
export const BigInteger = {
  clamp: _clampBigInteger,
};

import * as _bigIntegerRange from "./_big_int_range/_func.mts";
export namespace BigIntegerRange {
  export const of = _bigIntegerRange._bigIntegerRangeOf;
  export const contains = _bigIntegerRange._bigIntegerRangeContains;
  export const equals = _bigIntegerRange._bigIntegerRangeEquals;
  export const sizeOf = _bigIntegerRange._sizeOfBigIntegerRange;
  export const toArray = _bigIntegerRange._bigIntegerRangeToArray;
  export const toIterator = _bigIntegerRange._bigIntegerRangeToIterator;
  export const toSet = _bigIntegerRange._bigIntegerRangeToSet;
}

import { _clampFinite, _normalizeFinite } from "./_finite/_func.mts";
export const Finite = {
  clamp: _clampFinite,
  normalize: _normalizeFinite,
};

import {
  _assertNonNegativeSafeInteger,
  _isNonNegativeSafeInteger,
} from "./_/_type_ext/_non_negative_safe_int.mts";
import { _isEvenSafeInteger } from "./_/_type_ext/_even_safe_int.mts";
import { _roundToSafeInteger } from "./_safe_int/_func.mts";
export const SafeInteger = {
  assertNonNegative: _assertNonNegativeSafeInteger,
  isEven: _isEvenSafeInteger,
  isNonNegative: _isNonNegativeSafeInteger,
  round: _roundToSafeInteger,
};

import * as _safeIntegerRange from "./_safe_int_range/_func.mts";
export namespace SafeIntegerRange {
  export const of = _safeIntegerRange._safeIntegerRangeOf;
  export const contains = _safeIntegerRange._safeIntegerRangeContains;
  export const equals = _safeIntegerRange._safeIntegerRangeEquals;
  export const sizeOf = _safeIntegerRange._sizeOfSafeIntegerRange;
  export const toArray = _safeIntegerRange._safeIntegerRangeToArray;
  export const toIterator = _safeIntegerRange._safeIntegerRangeToIterator;
  export const toSet = _safeIntegerRange._safeIntegerRangeToSet;
}

//TODO

export {
  type BigUint,
  BigUint128,
  BigUint64,
  type Uint,
  Uint16,
  Uint24,
  Uint32,
  Uint48,
  Uint6,
  Uint7,
  Uint8,
} from "./int_x/mod.mts";
