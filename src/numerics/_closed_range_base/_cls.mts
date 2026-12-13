import type { _finite, _numeric } from "../_/_type_ext/_def/_defs.mts";
import { _rangeInvalid, _rangeOverflow } from "../../_/_range_error/_func.mts";

// ArrayやSetに変換許可する最大サイズ
const _CONVERTIBLE_MAX_SIZE = 65536;

export abstract class _ClosedRangeBase<
  T extends _numeric,
  BaseT extends _numeric,
> {
  readonly #minValue: T;
  readonly #maxValue: T;

  protected constructor(minValue: T, maxValue: T) {
    // 型はサブクラスでチェックすること
    // サイズもサブクラスでチェックすること（例：Tがnumberの場合、minとmaxの差がNumber.MAX_SAFE_INTEGERを超える場合はエラー）
    if (minValue > maxValue) {
      throw _rangeInvalid();
    }

    this.#minValue = minValue;
    this.#maxValue = maxValue;
  }

  get minValue(): T {
    return this.#minValue;
  }

  get maxValue(): T {
    return this.#maxValue;
  }

  abstract get size(): BaseT;

  equals(test: _ClosedRangeBase<T, BaseT>): boolean {
    return (test instanceof _ClosedRangeBase) &&
      (this.#minValue === test.#minValue) &&
      (this.#maxValue === test.#maxValue);
  }

  overlaps(test: _ClosedRangeBase<T, BaseT>): boolean {
    return (test instanceof _ClosedRangeBase) &&
      ((this.#minValue <= test.#maxValue) ||
        (this.#maxValue >= test.#maxValue));
  }

  isSubsetOf(test: _ClosedRangeBase<T, BaseT>): boolean {
    return (test instanceof _ClosedRangeBase) &&
      (this.#minValue >= test.#minValue) && (this.#maxValue <= test.#maxValue);
  }

  isSupersetOf(test: _ClosedRangeBase<T, BaseT>): boolean {
    return (test instanceof _ClosedRangeBase) &&
      (this.#minValue <= test.#minValue) && (this.#maxValue >= test.#maxValue);
  }

  isDisjointFrom(test: _ClosedRangeBase<T, BaseT>): boolean {
    return (test instanceof _ClosedRangeBase) &&
      ((this.#minValue > test.#maxValue) || (this.#maxValue < test.#minValue));
  }

  abstract contains(test: BaseT): boolean;

  [Symbol.iterator](): IteratorObject<T> {
    return Iterator.from((function* (minValue: T, maxValue: T) {
      for (let i = minValue; i <= maxValue; i++) {
        yield i;
      }
    })(this.#minValue, this.#maxValue));
  }

  values(): IteratorObject<T> {
    return this[Symbol.iterator]();
  }

  toArray(): Array<T> {
    if (this.size > _CONVERTIBLE_MAX_SIZE) {
      throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
    }
    return [...this[Symbol.iterator]()];
  }

  toSet(): Set<T> {
    if (this.size > _CONVERTIBLE_MAX_SIZE) {
      throw _rangeOverflow(_CONVERTIBLE_MAX_SIZE, "Size of range");
    }
    return new Set(this[Symbol.iterator]());
  }
}
