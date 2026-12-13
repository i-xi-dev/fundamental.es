import type { _numeric } from "../_/_type_ext/_def/_defs.mts";

export interface __Range<
  BaseT extends _numeric,
  T extends BaseT = BaseT,
> {
  contains(test: BaseT): /* test is T */ boolean;
  //XXX overlaps(test: __Range<BaseT, BaseT>): boolean;
}
