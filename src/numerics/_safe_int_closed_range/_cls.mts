import type { _safeint } from "../_/_type_ext/_def/_defs.mts";
import {
  _assertSafeInteger,
  _isSafeInteger,
} from "../_/_type_ext/_safe_int.mts";
import { _ClosedRangeBase } from "../_closed_range_base/_cls.mts";
import { _rangeOverflow } from "../../_/_range_error/_func.mts";

export class _SafeIntegerClosedRange<T extends _safeint>
  extends _ClosedRangeBase<T, _safeint> {
  static of<T extends _safeint>(
    minValue: T,
    maxValue: T,
  ): _SafeIntegerClosedRange<T> {
    _assertSafeInteger(minValue, "Lower bound of range");
    _assertSafeInteger(maxValue, "Upper bound of range");
    if ((maxValue - minValue + 1) > Number.MAX_SAFE_INTEGER) {
      throw _rangeOverflow(Number.MAX_SAFE_INTEGER, "Size of range");
    }

    return new _SafeIntegerClosedRange(minValue, maxValue);
  }

  override get size(): _safeint {
    return this.maxValue - this.minValue + 1;
  }

  override contains(test: _safeint): boolean {
    return _isSafeInteger(test) && (test >= this.minValue) &&
      (test <= this.maxValue);
  }
}
