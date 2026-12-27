import type { _BigIntegerRange } from "../_/_type/_closed_range/_big_int_range.mts";
import { _assertBigInteger, _isBigInteger } from "../../_/_type/_bigint.mts";
import {
  _assertBigIntegerRange,
  _isBigIntegerRange,
} from "../_/_type/_big_int_range.mts";
import { _inNumericRange } from "../../_/_.mts";
import { _rangeInvalid, _rangeOverflow } from "../../_/_range_error/_func.mts";

export function _bigIntegerRangeOf<T extends bigint>(
  minValue: T,
  maxValue: T,
): _BigIntegerRange<T> {
  _assertBigInteger(minValue, "Lower bound of range");
  _assertBigInteger(maxValue, "Upper bound of range");
  if (minValue > maxValue) {
    throw _rangeInvalid();
  }

  return Object.freeze([minValue, maxValue]);
}

function __sizeOfRange(
  range: _BigIntegerRange<bigint>,
): bigint {
  const [minValue, maxValue] = range;
  return maxValue - minValue + 1n;
}

export function _sizeOfBigIntegerRange(
  range: _BigIntegerRange<bigint>,
): bigint {
  _assertBigIntegerRange(range, "Input"); //TODO アサーションが確実に不要な場合に省略したい
  return __sizeOfRange(range);
}

export function _bigIntegerRangeContains(
  range: _BigIntegerRange<bigint>,
  test: bigint,
): boolean {
  _assertBigIntegerRange(range, "Input");

  return _isBigInteger(test) && _inNumericRange(test, ...range);
}

export function _bigIntegerRangeEquals<T extends bigint>(
  a: _BigIntegerRange<T>,
  b: _BigIntegerRange<T>,
): boolean {
  if (_isBigIntegerRange(a) && _isBigIntegerRange(b)) {
    const [aMin, aMax] = a;
    const [bMin, bMax] = b;
    return (aMin === bMin) && (aMax === bMax);
  }
  return false;
}

//XXX union,intersection,...

function __toIterator<T extends bigint>(
  range: _BigIntegerRange<T>,
): IteratorObject<T> {
  return Iterator.from((function* (minValue: T, maxValue: T) {
    for (let i = minValue; i <= maxValue; i++) {
      yield i;
    }
  })(...range));
}

export function _bigIntegerRangeToIterator<T extends bigint>(
  range: _BigIntegerRange<T>,
): IteratorObject<T> {
  _assertBigIntegerRange(range, "Input");
  return __toIterator(range);
}

// ArrayやSetに変換許可する最大サイズ
const _CONVERTIBLE_MAX_SIZE = 65536;

export function _bigIntegerRangeToArray<T extends bigint>(
  range: _BigIntegerRange<T>,
): Array<T> {
  _assertBigIntegerRange(range, "Input");

  if (__sizeOfRange(range) > _CONVERTIBLE_MAX_SIZE) {
    throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
  }

  return [...__toIterator(range)];
}

export function _bigIntegerRangeToSet<T extends bigint>(
  range: _BigIntegerRange<T>,
): Set<T> {
  _assertBigIntegerRange(range, "Input");

  if (__sizeOfRange(range) > _CONVERTIBLE_MAX_SIZE) {
    throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
  }

  return new Set(__toIterator(range));
}
