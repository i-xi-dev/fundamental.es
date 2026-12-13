import { _assertBigInteger, _isBigInteger } from "../../_/_type/_bigint.mts";
import { _ClosedRangeBase } from "../_closed_range_base/_cls.mts";

export class _BigIntegerClosedRange<T extends bigint>
  extends _ClosedRangeBase<T, bigint> {
  static of<T extends bigint>(
    minValue: T,
    maxValue: T,
  ): _BigIntegerClosedRange<T> {
    _assertBigInteger(minValue, "Lower bound of range");
    _assertBigInteger(maxValue, "Upper bound of range");

    return new _BigIntegerClosedRange(minValue, maxValue);
  }

  override get size(): bigint {
    return (this.maxValue as bigint) - (this.minValue as bigint) + 1n;
  }

  override contains(test: bigint): boolean {
    return _isBigInteger(test) && (test >= this.minValue) &&
      (test <= this.maxValue);
  }
}
