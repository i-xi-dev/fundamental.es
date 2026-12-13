export {
  _assertFinite as assertFinite,
  _isFinite as isFinite,
} from "./_/_type_ext/_finite.mts";

export {
  _assertSafeInteger as assertSafeInteger,
  _isSafeInteger as isSafeInteger,
} from "./_/_type_ext/_safe_int.mts";

export { _isNonNegative as isNonNegative } from "./_/_.mts";

import { _clampBigInteger } from "./_big_int/_func.mts";
export const BigInteger = { clamp: _clampBigInteger };

export { _BigIntegerClosedRange as BigIntegerClosedRange } from "./_big_int_closed_range/_cls.mts";

import { _clampFinite, _normalizeFinite } from "./_finite/_func.mts";
export const Finite = { clamp: _clampFinite, normalize: _normalizeFinite };

export { _Radix as Radix } from "./_/_type/_radix.mts";

export { _RoundingMode as RoundingMode } from "./_/_type/_rounding_mode.mts";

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

export { _SafeIntegerClosedRange as SafeIntegerClosedRange } from "./_safe_int_closed_range/_cls.mts";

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
