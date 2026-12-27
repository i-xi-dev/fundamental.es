import { _isTuple } from "../_tuple.mts";
import { _typeMismatch } from "../../../_/_type_error/_func..mts";

// deno-lint-ignore no-explicit-any
export function _isDouble<T = any>(
  test: unknown,
  check?: (test: unknown) => test is T,
): test is [T, T] {
  return _isTuple(test, 2, check);
}

function _mustBeDouble(itemTypeDesc: string, target: string): TypeError {
  return _typeMismatch(`a double of ${itemTypeDesc}`, target);
}

// deno-lint-ignore no-explicit-any
export function _assertDouble<T = any>(
  test: unknown,
  itemTypeDesc: string,
  label: string,
  check?: (test: unknown) => test is T,
): asserts test is [T, T] {
  if (_isTuple(test, 2, check) !== true) {
    throw _mustBeDouble(itemTypeDesc, label);
  }
}
