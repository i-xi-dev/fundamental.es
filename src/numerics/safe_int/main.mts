import type { _finite, _safeint } from "../_/_type_ext/_def/_defs.mts";
import { _assertFinite } from "../_/_type_ext/_finite.mts";
import { _isEvenSafeInteger } from "../_/_type_ext/_even_safe_int.mts";
import { _isNonNegativeSafeInteger } from "../_/_type_ext/_non_negative_safe_int.mts";
import { _normalizeFinite, _roundToSafeInt } from "../_internal/common.mts";
import { _NumericException } from "../_internal/error/mod.mts";
import { RoundingMode } from "../rounding_mode.mts";

export { _isNonNegativeSafeInteger as isNonNegative };

export function assertNonNegative(test: _safeint, label: string): void {
  if ((_isNonNegativeSafeInteger(test)) !== true) {
    throw _NumericException.mustBeNonNegativeSafeInteger(label);
  }
}

export { _isEvenSafeInteger as isEven };

export function round(
  value: _finite,
  roundingMode?: RoundingMode,
): _safeint {
  _assertFinite(value, "Input");
  return _roundToSafeInt(value, roundingMode);
}
