import { _isTuple } from "../_tuple.mts";

// deno-lint-ignore no-explicit-any
export function _isTriple<T = any>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is [T, T, T] {
  return _isTuple(test, 3, check);
}
