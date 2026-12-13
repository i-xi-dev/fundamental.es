import type { _finite, _safeint } from "../_/_type_ext/_def/_defs.mts";
import { _assertFinite } from "../_/_type_ext/_finite.mts";
import { _isEvenSafeInteger } from "../_/_type_ext/_even_safe_int.mts";
import { _normalizeFinite } from "../_finite/_func.mts";
import { _RoundingMode } from "../_/_type/_rounding_mode.mts";

export function _roundToSafeInteger(
  value: _finite,
  roundingMode?: _RoundingMode,
): _safeint {
  _assertFinite(value, "Input");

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
