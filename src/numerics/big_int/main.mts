import { _assertBigInteger } from "../../_/_type/_bigint.mts";
import { _clampBigInt } from "../_internal/common.mts";
import { _rangeInvalid } from "../../_/_range_error/_func.mts";

export function clamp<T extends bigint>(
  value: bigint,
  min: T,
  max: T,
): T {
  _assertBigInteger(value, "Input");
  _assertBigInteger(min, "Lower bound");
  _assertBigInteger(max, "Upper bound");
  if (min > max) {
    throw _rangeInvalid();
  }

  return _clampBigInt<T>(value, min, max);
}
