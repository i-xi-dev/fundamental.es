export function _typeMismatch(expectedType: string, target: string): TypeError {
  const msg = `${target} must be ${expectedType}`;
  return new TypeError(msg);
}

export function _isNullOrUndefined(test: unknown): test is null | undefined {
  return (test === null) || (test === undefined);
}

export function _inNumericRange(
  test: number | bigint,
  min: number | bigint,
  max: number | bigint,
): boolean {
  return (test >= min) && (test <= max);
}
