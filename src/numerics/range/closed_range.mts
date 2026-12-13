import type { _numeric } from "../_/_type_ext/_def/_defs.mts";
import { __Range } from "./_range.mts";

export interface ClosedRange<
  BaseT extends _numeric,
  T extends BaseT = BaseT,
> extends __Range<BaseT, T> {
  get min(): T;
  get max(): T;
  [Symbol.iterator](): IterableIterator<T, void, void>;
}
