import type { _BigIntegerRange } from "./_closed_range/_big_int_range.mts";
import {
  _assertDouble,
  _isDouble,
} from "../../../collections/_type/_tuple/_double.mts";
import { _isBigInteger } from "../../../_/_type/_bigint.mts";
import { _rangeInvalid } from "../../../_/_range_error/_func.mts";

export function _isBigIntegerRange<T extends bigint = bigint>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is _BigIntegerRange<T> {
  return _isDouble(test, check ?? _isBigInteger) &&
    (test[0] <= test[1]);
}

export function _assertBigIntegerRange<T extends bigint = bigint>(
  test: unknown,
  label: string,
  check?: (test: unknown) => test is T,
): asserts test is _BigIntegerRange<T> {
  _assertDouble(test, "`bigint`s", label, check ?? _isBigInteger);

  if (test[0] > test[1]) {
    throw _rangeInvalid();
  }
}
