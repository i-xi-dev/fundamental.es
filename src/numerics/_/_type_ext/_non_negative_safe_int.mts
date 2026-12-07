import { _assertSafeInteger, _isSafeInteger } from "./_safe_int.mts";

export function _isNonNegativeSafeInteger(test: number): boolean {
  return _isSafeInteger(test) && ((test as number) >= 0);
}

export function _mustBeNonNegativeSafeInteger(target: string): RangeError {
  return new RangeError(
    `${target} must be a \`number\` within the range of non-negative safe-integer`,
  );
}

export function _assertNonNegativeSafeInteger(
  test: number,
  label: string,
): void {
  _assertSafeInteger(test, label);

  if (((test as number) >= 0) !== true) {
    throw _mustBeNonNegativeSafeInteger(label);
  }
}
