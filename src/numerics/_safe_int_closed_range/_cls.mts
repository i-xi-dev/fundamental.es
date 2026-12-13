import type { _safeint } from "../_/_type_ext/_def/_defs.mts";
import { _assertSafeInteger } from "../_/_type_ext/_safe_int.mts";
import { _ClosedRangeBase } from "../_closed_range_base/_cls.mts";
import { _rangeOverflow } from "../../_/_range_error/_func.mts";

export class _SafeIntegerClosedRange extends _ClosedRangeBase<_safeint> {
  static of(minValue: _safeint, maxValue: _safeint): _SafeIntegerClosedRange {
    _assertSafeInteger(minValue, "Lower bound of range");
    _assertSafeInteger(maxValue, "Upper bound of range");
    if ((maxValue - minValue + 1) > Number.MAX_SAFE_INTEGER) {
      throw _rangeOverflow(Number.MAX_SAFE_INTEGER, "Size of range");
    }

    return new _SafeIntegerClosedRange(minValue, maxValue);
  }

  get size(): _safeint {
    return this.maxValue - this.minValue + 1;
  }
}
