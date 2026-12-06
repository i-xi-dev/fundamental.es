import type { _safeint } from "../../numerics/_/_type_alias/_def/_defs.mts";

export function of(message: string): RangeError {
  return new RangeError(message);
}
