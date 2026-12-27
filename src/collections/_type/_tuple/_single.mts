import { _isTuple } from "../_tuple.mts";

// deno-lint-ignore no-explicit-any
export function _isSingle<T = any>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is [T] {
  return _isTuple(test, 1, check);
}
