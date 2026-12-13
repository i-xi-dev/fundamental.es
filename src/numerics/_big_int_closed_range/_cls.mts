import { _assertBigInteger } from "../../_/_type/_bigint.mts";
import { _ClosedRangeBase } from "../_closed_range_base/_cls.mts";

export class _BigIntegerClosedRange extends _ClosedRangeBase<bigint> {
  static of(minValue: bigint, maxValue: bigint): _BigIntegerClosedRange {
    _assertBigInteger(minValue, "Lower bound of range");
    _assertBigInteger(maxValue, "Upper bound of range");

    return new _BigIntegerClosedRange(minValue, maxValue);
  }

  get size(): bigint {
    return this.maxValue - this.minValue + 1n;
  }
}
