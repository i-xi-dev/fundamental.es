import type { _safeint } from "../../numerics/_/_type_alias/_def/_defs.mts";

export function of(message: string): RangeError {
  return new RangeError(message);
}

export function lengthUnexpected(
  target: string,
  expectedLength: _safeint,
): RangeError {
  return of(`The length of ${target} must be ${expectedLength}`);
}
