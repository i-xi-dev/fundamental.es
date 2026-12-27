import type { _safeint } from "../../_type_ext/_def/_defs.mts";
import { _IntegerRange } from "./_int_range.mts";

export type _SafeIntegerRange<T extends _safeint> = _IntegerRange<T>;
