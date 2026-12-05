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
