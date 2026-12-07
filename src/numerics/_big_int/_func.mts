import { _rangeInvalid } from "../../_/_range_error/_func.mts";
import { _assertBigInteger } from "../../_/_type/_bigint.mts";

function _minBigIntegerOf(...values: bigint[]): bigint {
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

function _maxBigIntegerOf(...values: bigint[]): bigint {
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

export function _clampBigInteger<T extends bigint>(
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

  return _minBigIntegerOf(_maxBigIntegerOf(value, min), max) as T;
}
