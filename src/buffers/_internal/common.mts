import type { _safeint } from "../../numerics/_/_type_ext/_def/_defs.mts";
import type { _uint8 } from "../../numerics/_/_type/_uint_n/_uint8.mts";
import { _isArray } from "../../collections/_type/_array.mts";
import { _isArrayBuffer } from "../../_/_type/_array_buffer.mts";
import { _isNonSharedUint8Array } from "../../_/_type/_non_shared_uint8_array.mts";
import { _isSharedArrayBuffer } from "../../_/_type/_shared_array_buffer.mts";
import { _isUint8 } from "../../numerics/_/_type/_uint8.mts";
import { TypeAlias } from "../../_internal/type_alias/mod.mts";
import { Uint16 } from "../../numerics/int_x/uint/mod.mts";

export type _Comparable =
  | ArrayBuffer
  | SharedArrayBuffer
  | ArrayBufferView<ArrayBuffer>
  | ArrayBufferView<SharedArrayBuffer>
  | Array</* _uint8 */ number>;

export function _comparableToBytes(
  input: _Comparable,
): TypeAlias.Bytes | Array<_uint8> | null {
  if (_isNonSharedUint8Array(input) === true) {
    return input;
  } else if (_isArrayBuffer(input) === true) {
    return new Uint8Array(input);
  } else if (_isSharedArrayBuffer(input) === true) {
    return Uint8Array.from(new Uint8Array(input));
  } else if (ArrayBuffer.isView(input) === true) {
    if (_isArrayBuffer(input.buffer) === true) {
      return new Uint8Array(input.buffer);
    }
    if (_isSharedArrayBuffer(input.buffer) === true) {
      return Uint8Array.from(new Uint8Array(input.buffer));
    }
  } else if (_isArray(input, _isUint8) === true) {
    return input;
  }
  return null;
}

export function _bytesStartsWith(
  self: TypeAlias.Bytes,
  other: _Comparable,
): boolean {
  const otherBytes = _comparableToBytes(other);
  if (otherBytes === null) {
    return false;
  }

  if (self.length < otherBytes.length) {
    return false;
  }

  for (let i = 0; i < otherBytes.length; i++) {
    if (self[i] !== otherBytes[i]) {
      return false;
    }
  }

  return true;
}

export function _bytesEquals(
  self: TypeAlias.Bytes,
  other: _Comparable,
): boolean {
  const otherBytes = _comparableToBytes(other);
  if (otherBytes === null) {
    return false;
  }

  if (self.length !== otherBytes.length) {
    return false;
  }
  return _bytesStartsWith(self, other);
}

export function _randomBytes(byteLength: _safeint): ArrayBuffer {
  const buffer = new ArrayBuffer(byteLength);
  let bytesSpan: Uint8Array<ArrayBuffer>;
  let filled = 0;
  // getRandomValuesは16ビットまでなので16ビットずつ処理する
  while (filled < buffer.byteLength) {
    if ((filled + Uint16.MAX_VALUE) >= buffer.byteLength) {
      bytesSpan = new Uint8Array(
        buffer,
        filled,
        buffer.byteLength % Uint16.MAX_VALUE,
      );
      globalThis.crypto.getRandomValues(bytesSpan);
      break;
    }

    bytesSpan = new Uint8Array(buffer, filled, Uint16.MAX_VALUE);
    globalThis.crypto.getRandomValues(bytesSpan);
    filled += Uint16.MAX_VALUE;
  }
  return buffer;
}
