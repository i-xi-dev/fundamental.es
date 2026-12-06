import { _isSafeInteger } from "./_safe_int.mts";

export function _isNonNegativeSafeInteger(test: number): boolean {
  return _isSafeInteger(test) && ((test as number) >= 0);
}
