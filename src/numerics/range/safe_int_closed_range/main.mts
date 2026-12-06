import type { _safeint } from "../../_/_type_ext/_def/_defs.mts";
import {
  _assertSafeInteger,
  _isSafeInteger,
  _mustBeSafeInteger,
} from "../../_/_type_ext/_safe_int.mts";
import { _ClosedRangeBase } from "../_closed_range_base.mts";
import { _Error } from "../../../_common/mod.mts";
import { _isNumber } from "../../../_/_type/_number.mts";
import { _normalizeFinite } from "../../_finite/_func.mts";
import { _NumericException } from "../../_internal/error/mod.mts";
import { ClosedRange } from "../closed_range.mts";

class _SafeIntClosedRangeImpl<T extends _safeint = _safeint>
  extends _ClosedRangeBase<_safeint, T> {
  constructor(min: T, max: T) {
    super(
      _normalizeFinite<T>(min),
      _normalizeFinite<T>(max),
    );
  }

  protected override _isBaseT(test: unknown): test is _safeint {
    return _isNumber(test) && _isSafeInteger(test);
  }

  protected override _typeMismatch(): TypeError {
    return _mustBeSafeInteger("Input");
  }
}

export function of<T extends _safeint = _safeint>(
  min: T,
  max: T,
): ClosedRange<_safeint, T> {
  _assertSafeInteger(min, "Lower bound");
  _assertSafeInteger(max, "Upper bound");
  // assert (min <= max) →コンストラクターでチェックされる

  return new _SafeIntClosedRangeImpl<T>(min, max);
}
