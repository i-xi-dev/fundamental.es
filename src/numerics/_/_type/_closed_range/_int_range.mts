import type { _NumericRange } from "./_numeric_range.mts";
import type { _safeint } from "../../_type_ext/_def/_defs.mts";

export type _IntegerRange<T extends (_safeint | bigint)> = _NumericRange<T>;
