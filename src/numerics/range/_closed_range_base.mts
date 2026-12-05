import type { _numeric } from "../_/_type_alias/_def/_defs.mts";
import { _rangeInvalid } from "../../_/_range_error/_func.mts";
import { ClosedRange } from "./closed_range.mts";

export abstract class _ClosedRangeBase<
  BaseT extends _numeric,
  T extends BaseT = BaseT,
> implements ClosedRange<BaseT, T> {
  readonly #min: T;
  readonly #max: T;

  constructor(min: T, max: T) {
    if ((this._isBaseT(min) && this._isBaseT(max)) !== true) {
      throw this._typeMismatch();
    } else if (min > max) {
      throw _rangeInvalid();
    }

    this.#min = min;
    this.#max = max;
  }

  get min(): T {
    return this.#min;
  }

  get max(): T {
    return this.#max;
  }

  protected abstract _isBaseT(test: unknown): test is BaseT;

  protected abstract _typeMismatch(): TypeError;

  contains(test: BaseT): boolean {
    return this._isBaseT(test) && (test >= this.#min) && (test <= this.#max);
  }

  [Symbol.iterator](): IterableIterator<T, void, void> {
    return (function* (min: T, max: T) {
      for (let i = min; i <= max; i++) {
        yield i;
      }
    })(this.#min, this.#max);
  }
}
