import type { _safeint } from "../_type_ext/_def/_defs.mts";
import type { _SafeIntegerRange } from "./_closed_range/_safe_int_range.mts";
import {
  _assertDouble,
  _isDouble,
} from "../../../collections/_type/_tuple/_double.mts";
import { _assertSafeInteger, _isSafeInteger } from "../_type_ext/_safe_int.mts";
import { _isNumber } from "../../../_/_type/_number.mts";
import { _rangeInvalid } from "../../../_/_range_error/_func.mts";

export function _isSafeIntegerRange<T extends _safeint = _safeint>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is _SafeIntegerRange<T> {
  return _isDouble(test, check ?? _isNumber) &&
    test.every((i) => _isSafeInteger(i)) &&
    (test[0] <= test[1]);
}

export function _assertSafeIntegerRange<T extends _safeint = _safeint>(
  test: unknown,
  label: string,
  check?: (test: unknown) => test is T,
): asserts test is _SafeIntegerRange<T> {
  _assertDouble(test, "`number`s", label, check ?? _isNumber);
  _assertSafeInteger(test[0], "The lower limit of the range");
  _assertSafeInteger(test[1], "The upper limit of the range");

  if (test[0] > test[1]) {
    throw _rangeInvalid();
  }
}
