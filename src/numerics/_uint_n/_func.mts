import type { _safeint } from "../_/_type_ext/_def/_defs.mts";

function _sizeOf(bitLength: _safeint): _safeint {
  return 2 ** bitLength;
}

function _minValueOf<T extends _safeint>(bitLength: _safeint): T {
  void bitLength;
  return 0 as T;
}

function _maxValueOf<T extends _safeint>(bitLength: _safeint): T {
  return _sizeOf(bitLength - 1) as T;
}

/*
namespace _UintN {
_fromBytes()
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
