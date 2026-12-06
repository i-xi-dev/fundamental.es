export {
  _assertFinite as assertFinite,
  _isFinite as isFinite,
} from "./_/_type_ext/_finite.mts";

export {
  _assertSafeInteger as assertSafeInteger,
  _isSafeInteger as isSafeInteger,
} from "./_/_type_ext/_safe_int.mts";

import { _clampFinite, _normalizeFinite } from "./_finite/_func.mts";
export const Finite = { clamp: _clampFinite, normalize: _normalizeFinite };

export { _RoundingMode as RoundingMode } from "./_/_type/_rounding_mode.mts";

//TODO

export { _isNonNegative as isNonNegative } from "./_internal/common.mts";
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
export { BigInteger } from "./big_int/mod.mts";
export {
  BigIntegerClosedRange,
  type ClosedRange,
  SafeIntegerClosedRange,
} from "./range/mod.mts";
export { Radix } from "./radix.mts";
export { SafeInteger } from "./safe_int/mod.mts";
export { SafeIntegerArray } from "./array/mod.mts";
