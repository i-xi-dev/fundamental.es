import type { _numeric } from "../../_type_ext/_def/_defs.mts";

// rangeはここでは closed range を指す
export type _NumericRange<T extends _numeric> = Readonly<
  [minValue: T, maxValue: T]
>;
