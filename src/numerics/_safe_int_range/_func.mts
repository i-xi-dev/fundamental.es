import type { _safeint } from "../_/_type_ext/_def/_defs.mts";
import type { _SafeIntegerRange } from "../_/_type/_closed_range/_safe_int_range.mts";
import {
  _assertSafeInteger,
  _isSafeInteger,
} from "../_/_type_ext/_safe_int.mts";
import {
  _assertSafeIntegerRange,
  _isSafeIntegerRange,
} from "../_/_type/_safe_int_range.mts";
import { _inNumericRange } from "../../_/_.mts";
import { _rangeInvalid, _rangeOverflow } from "../../_/_range_error/_func.mts";

export function _safeIntegerRangeOf<T extends _safeint>(
  minValue: T,
  maxValue: T,
): _SafeIntegerRange<T> {
  _assertSafeInteger(minValue, "Lower bound of range");
  _assertSafeInteger(maxValue, "Upper bound of range");
  if (minValue > maxValue) {
    throw _rangeInvalid();
  }

  return Object.freeze([minValue, maxValue]);
}

function __sizeOfRange(
  range: _SafeIntegerRange<_safeint>,
): _safeint {
  const [minValue, maxValue] = range;
  const size = maxValue - minValue + 1;
  if (size > Number.MAX_SAFE_INTEGER) {
    throw _rangeOverflow(Number.MAX_SAFE_INTEGER, "Size of range");
  }
  return size;
}

export function _sizeOfSafeIntegerRange(
  range: _SafeIntegerRange<_safeint>,
): _safeint {
  _assertSafeIntegerRange(range, "Input");
  return __sizeOfRange(range);
}

export function _safeIntegerRangeContains(
  range: _SafeIntegerRange<_safeint>,
  test: _safeint,
): boolean {
  _assertSafeIntegerRange(range, "Input");

  return _isSafeInteger(test) && _inNumericRange(test, ...range);
}

export function _safeIntegerRangeEquals<T extends _safeint>(
  a: _SafeIntegerRange<T>,
  b: _SafeIntegerRange<T>,
): boolean {
  if (_isSafeIntegerRange(a) && _isSafeIntegerRange(b)) {
    const [aMin, aMax] = a;
    const [bMin, bMax] = b;
    return (aMin === bMin) && (aMax === bMax);
  }
  return false;
}

//XXX union,intersection,...

function __toIterator<T extends _safeint>(
  range: _SafeIntegerRange<T>,
): IteratorObject<T> {
  return Iterator.from((function* (minValue: T, maxValue: T) {
    for (let i = minValue; i <= maxValue; i++) {
      yield i;
    }
  })(...range));
}

export function _safeIntegerRangeToIterator<T extends _safeint>(
  range: _SafeIntegerRange<T>,
): IteratorObject<T> {
  _assertSafeIntegerRange(range, "Input");
  return __toIterator(range);
}

// ArrayやSetに変換許可する最大サイズ
const _CONVERTIBLE_MAX_SIZE = 65536;

export function _safeIntegerRangeToArray<T extends _safeint>(
  range: _SafeIntegerRange<T>,
): Array<T> {
  _assertSafeIntegerRange(range, "Input");

  if (__sizeOfRange(range) > _CONVERTIBLE_MAX_SIZE) {
    throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
  }

  return [...__toIterator(range)];
}

export function _safeIntegerRangeToSet<T extends _safeint>(
  range: _SafeIntegerRange<T>,
): Set<T> {
  _assertSafeIntegerRange(range, "Input");

  if (__sizeOfRange(range) > _CONVERTIBLE_MAX_SIZE) {
    throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
  }

  return new Set(__toIterator(range));
}
