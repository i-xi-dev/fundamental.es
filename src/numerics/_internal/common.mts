import type { _finite, _safeint } from "../_/_type_ext/_def/_defs.mts";
import { _isBigInteger } from "../../_/_type/_bigint.mts";
import { _isEvenSafeInteger } from "../_/_type_ext/_even_safe_int.mts";
import { _isNumber } from "../../_/_type/_number.mts";
import {
  _isSafeInteger,
  _mustBeSafeInteger,
} from "../_/_type_ext/_safe_int.mts";
import { _mustBeUintN } from "../_/_type/_uint_n.mts";
import { _normalizeFinite } from "../_finite/_func.mts";
import { _NumericException } from "./error/mod.mts";
import { _RoundingMode } from "../_/_type/_rounding_mode.mts";

// numeric -----------------------------------------------------------

export function _isNonNegative(value: _finite | bigint): boolean {
  return (_isNumber(value) || _isBigInteger(value)) && (value >= 0);
}

// safeint -----------------------------------------------------------

export function _roundToSafeInt(
  value: _finite,
  roundingMode?: _RoundingMode,
): _safeint {
  if (Number.isInteger(value)) {
    return _normalizeFinite<_safeint>(value);
  }

  const integralPart = _normalizeFinite<_safeint>(Math.trunc(value));
  const integralPartIsEven = _isEvenSafeInteger(integralPart);

  const nearestP = _normalizeFinite<_safeint>(Math.ceil(value));
  const nearestN = _normalizeFinite<_safeint>(Math.floor(value));
  const sourceIsNegative = value < 0;
  const nearestPH = nearestP - 0.5;
  const nearestNH = nearestN + 0.5;

  const halfUp = (): number => {
    return (value >= nearestPH) ? nearestP : nearestN;
  };

  const halfDown = (): number => {
    return (value <= nearestNH) ? nearestN : nearestP;
  };

  switch (roundingMode) {
    case _RoundingMode.CEIL:
      return nearestP;

    case _RoundingMode.FLOOR:
      return nearestN;

    case _RoundingMode.TRUNC:
      return integralPart;

    case _RoundingMode.EXPAND:
      return sourceIsNegative ? nearestN : nearestP;

    case _RoundingMode.HALF_CEIL:
      return halfUp();

    case _RoundingMode.HALF_FLOOR:
      return halfDown();

    case _RoundingMode.HALF_TRUNC:
      return sourceIsNegative ? halfUp() : halfDown();

    case _RoundingMode.HALF_EVEN:
      if (sourceIsNegative) {
        if (value === nearestPH) {
          return integralPartIsEven ? integralPart : nearestN;
        }
        return halfDown();
      }

      if (value === nearestNH) {
        return integralPartIsEven ? integralPart : nearestP;
      }
      return halfUp();

    default: // case _RoundingMode.HALF_EXPAND:
      return sourceIsNegative ? halfDown() : halfUp();
  }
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
