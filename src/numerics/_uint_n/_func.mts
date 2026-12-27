import type { _safeint } from "../_/_type_ext/_def/_defs.mts";
import type { _SafeIntegerRange } from "../_/_type/_closed_range/_safe_int_range.mts";
import type { _uint8 } from "../_/_type/_uint_n/_uint8.mts";
import { _assertNonNegativeSafeInteger } from "../_/_type_ext/_non_negative_safe_int.mts";
import { _assertNonSharedUint8Array } from "../../_/_type/_non_shared_uint8_array.mts";
import { _mustBeUintN } from "../_/_type/_uint_n.mts";
import {
  _rangeOutOfBounds,
  _rangeOverflow,
} from "../../_/_range_error/_func.mts";
import { _safeIntegerRangeContains } from "../_safe_int_range/_func.mts";
import { Byte as _x_Byte } from "../../buffers/byte/mod.mts";
import { ByteOrder as _x_ByteOrder } from "../../buffers/byte_order.mts";
import { Io as _x_Io } from "../../_internal/io/mod.mts";

function __sizeOf(bitLength: _safeint): _safeint {
  return 2 ** bitLength;
}

function _sizeOfUintN(bitLength: _safeint): _safeint {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  return __sizeOf(bitLength);
}

function _byteLengthOfUintN(bitLength: _safeint): _safeint {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  return Math.ceil(bitLength / _x_Byte.BITS);
}

function _minValueOfUintN<T extends _safeint>(bitLength: _safeint): T {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  return 0 as T;
}

function _maxValueOfUintN<T extends _safeint>(bitLength: _safeint): T {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  return (__sizeOf(bitLength) - 1) as T;
}

function _rangeOfUintN<T extends _safeint>(
  bitLength: _safeint,
): _SafeIntegerRange<T> {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  const minValue = 0 as T;
  const maxValue = (__sizeOf(bitLength) - 1) as T;
  return [minValue, maxValue];
}

function _uintNFromBytes<T extends _safeint>(
  bitLength: _safeint,
  bytes: Uint8Array<ArrayBuffer>,
  byteOrder?: _x_ByteOrder,
): T {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  _assertNonSharedUint8Array(bytes, "Input");
  const byteLength = _byteLengthOfUintN(bitLength);
  if (bytes.length !== byteLength) {
    throw _rangeOutOfBounds(byteLength, "The length of input");
  }

  const resolvedByteOrder = _x_Io.resolveByteOrder(byteOrder);

  //XXX 32以下はUint32Arrayにした方が多分速い

  const x = (resolvedByteOrder === _x_ByteOrder.LITTLE_ENDIAN)
    ? [...bytes]
    : [...bytes].reverse();

  let result = x[0];
  for (let i = 1; i < x.length; i++) {
    result += x[i] * (0x100 ** i);
  }

  const maxValue = _maxValueOfUintN<T>(bitLength);
  if (result > maxValue) { // #bitLength % 8 === 0のときは発生しない
    throw _rangeOverflow(maxValue, "Input");
  }
  return result as T;
}

function _extractByte(unit: _safeint, pos: _safeint): _uint8 {
  const x1 = 0x100 ** pos;
  const x2 = (unit >= x1) ? (unit % x1) : unit;
  return Math.trunc(x2 / (0x100 ** (pos - 1))) as _uint8;
}

function _uintNToBytes<T extends _safeint>(
  bitLength: _safeint,
  value: T,
  byteOrder?: _x_ByteOrder,
): Uint8Array<ArrayBuffer> {
  _assertNonNegativeSafeInteger(bitLength, "Input");
  const range = _rangeOfUintN(bitLength);
  if (_safeIntegerRangeContains(range, value) !== true) {
    throw _mustBeUintN(bitLength, "Input");
  }

  const resolvedByteOrder = _x_Io.resolveByteOrder(byteOrder);

  const byteLength = _byteLengthOfUintN(bitLength);
  if (byteLength === 1) {
    return Uint8Array.of(value);
  }

  const bytes: Array<_uint8> = [];
  bytes.push((value % 0x100) as _uint8);
  for (let i = 2; i <= 6; i++) { // 16-48
    if (bitLength >= (_x_Byte.BITS * i)) {
      bytes.push(_extractByte(value, i));
    }
  }
  return Uint8Array.from(
    (resolvedByteOrder === _x_ByteOrder.LITTLE_ENDIAN)
      ? bytes
      : bytes.reverse(),
  );
}

/*
namespace _UintN {
_bitwiseAnd()
_bitwiseOr()
_bitwiseXOr()
_bitwiseNot()
_rotateLeft()
_rotateRight()
_truncateFrom()
_saturateFrom()
}
*/
