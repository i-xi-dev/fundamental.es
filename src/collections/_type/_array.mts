// deno-lint-ignore no-explicit-any
export function _isArray<T = any>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is Array<T> {
  if (check) {
    return Array.isArray(test) && test.every((i) => check(i));
  }
  return Array.isArray(test);
}
