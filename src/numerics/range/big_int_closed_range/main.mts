import { _ClosedRangeBase } from "../_closed_range_base.mts";
import { _Error } from "../../../_common/mod.mts";
import { _isBigInteger, _mustBeBigInteger } from "../../../_/_type/_bigint.mts";
import { ClosedRange } from "../closed_range.mts";

class _BigIntClosedRangeImpl<T extends bigint = bigint>
  extends _ClosedRangeBase<bigint, T> {
  constructor(min: T, max: T) {
    super(min, max);
  }

  protected override _isBaseT(test: unknown): test is bigint {
    return _isBigInteger(test);
  }

  protected override _typeMismatch(): TypeError {
    return _mustBeBigInteger("Input");
  }
}

export function of<T extends bigint = bigint>(
  min: T,
  max: T,
): ClosedRange<bigint, T> {
  return new _BigIntClosedRangeImpl<T>(min, max);
}
