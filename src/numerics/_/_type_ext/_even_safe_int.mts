import { _isSafeInteger } from "./_safe_int.mts";

export function _isEvenSafeInteger(test: number): boolean {
  return _isSafeInteger(test) && ((test % 2) === 0);
}
