import type { _safeint } from "../_/_type_ext/_def/_defs.mts";
import { _assertNonSharedUint8Array } from "../../_/_type/_non_shared_uint8_array.mts";
import {
  _rangeOutOfBounds,
  _rangeOverflow,
} from "../../_/_range_error/_func.mts";
import { Byte as _x_Byte } from "../../buffers/byte/mod.mts";
import { ByteOrder as _x_ByteOrder } from "../../buffers/byte_order.mts";
import { Io as _x_Io } from "../../_internal/io/mod.mts";

function _sizeOfUintN(bitLength: _safeint): _safeint {
  return 2 ** bitLength;
}

function _byteLengthOfUintN(bitLength: _safeint): _safeint {
  return Math.ceil(bitLength / _x_Byte.BITS);
}

function _minValueOfUintN<T extends _safeint>(bitLength: _safeint): T {
  void bitLength;
  return 0 as T;
}

function _maxValueOfUintN<T extends _safeint>(bitLength: _safeint): T {
  return _sizeOfUintN(bitLength - 1) as T;
}

function _uintNFromBytes<T extends _safeint>(
  bitLength: _safeint,
  bytes: Uint8Array<ArrayBuffer>,
  byteOrder?: _x_ByteOrder,
): T {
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

/*
namespace _UintN {
_toBytes()
_bitwiseAnd()
_bitwiseOr()
_bitwiseXOr()
_bitwiseNot()
_rotateLeft()
_rotateRight()
_truncateFrom()
_saturateFrom()
_toRange
}
*/
