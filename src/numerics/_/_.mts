import type { _finite } from "./_type_ext/_def/_defs.mts";
import { _isBigInteger } from "../../_/_type/_bigint.mts";
import { _isNumber } from "../../_/_type/_number.mts";

export function _isNonNegative(value: _finite | bigint): boolean {
  return (_isNumber(value) || _isBigInteger(value)) && (value >= 0);
}
