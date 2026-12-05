import { _typeMismatch } from "../_type_error/_func..mts";

// realm違いは偽になる
export function _isUint8Array(
  test: unknown,
): test is Uint8Array<ArrayBufferLike> {
  return test instanceof Uint8Array;
}

function _mustBeUint8Array(target: string): TypeError {
  return _typeMismatch("an `Uint8Array`", target);
}

export function _assertUint8Array(
  test: unknown,
  label: string,
): asserts test is Uint8Array<ArrayBufferLike> {
  if (_isUint8Array(test) !== true) {
    throw _mustBeUint8Array(label);
  }
}
