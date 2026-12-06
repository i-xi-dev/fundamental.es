import type { _finite } from "../_/_type_ext/_def/_defs.mts";
import { _assertFinite } from "../_/_type_ext/_finite.mts";
import { _rangeInvalid } from "../../_/_range_error/_func.mts";

export function _normalizeFinite<T extends _finite>(value: _finite): T {
  _assertFinite(value, "Input");
  return ((value === 0) ? (value + 0) : value) as T; // -0を0
}

export function _clampFinite<T extends _finite>(
  value: _finite,
  min: T,
  max: T,
): T {
  _assertFinite(value, "Input");
  _assertFinite(min, "Lower bound");
  _assertFinite(max, "Upper bound");
  if (min > max) {
    throw _rangeInvalid();
  }

  return _normalizeFinite<T>(Math.min(Math.max(value, min), max));
}
