import { _safeint } from "../../numerics/_/_type_ext/_def/_defs.mts";

// deno-lint-ignore no-explicit-any
export function _isTuple<T = any>(
  test: unknown,
  size: _safeint,
  check?: (test: unknown) => test is T,
): test is Array<T> {
  if (Array.isArray(test) !== true) {
    return false;
  }

  if (test.length !== size) { // `size` must be positive integer
    return false;
  }

  if (check) {
    return test.every((i) => check(i));
  }
  return true;
}
