import { _isArrayBuffer } from "./_array_buffer.mts";
import { _isUint8Array } from "./_uint8_array.mts";
import { _typeMismatch } from "../_type_error/_func..mts";

// realm違いは偽になる
export function _isNonSharedUint8Array(
  test: unknown,
): test is Uint8Array<ArrayBuffer> {
  return _isUint8Array(test) && _isArrayBuffer(test.buffer);
}

function _mustBeNonSharedUint8Array(target: string): TypeError {
  return _typeMismatch(
    "an `Uint8Array` that references an `ArrayBuffer`",
    target,
  );
}

export function _assertNonSharedUint8Array(
  test: unknown,
  label: string,
): asserts test is Uint8Array<ArrayBuffer> {
  if (_isNonSharedUint8Array(test) !== true) {
    throw _mustBeNonSharedUint8Array(label);
  }
}
