import type {
  _safeint,
  _uint16,
  _uint24,
  _uint32,
  _uint48,
} from "../../_/_type_ext/_def/_defs.mts";
import type { _uint6 } from "../../_/_type/_uint_n/_uint6.mts";
import type { _uint7 } from "../../_/_type/_uint_n/_uint7.mts";
import type { _uint8 } from "../../_/_type/_uint_n/_uint8.mts";
import { _assertNonSharedUint8Array } from "../../../_/_type/_non_shared_uint8_array.mts";
import {
  _assertSafeInteger,
  _isSafeInteger,
} from "../../_/_type_ext/_safe_int.mts";
import { _clampFinite } from "../../_finite/_func.mts";
import { _Error } from "../../../_common/mod.mts";
import { _mustBeUintN } from "../../_/_type/_uint_n.mts";
import { _normalizeOffset } from "../_utils.mts";
import {
  _rangeOutOfBounds,
  _rangeOverflow,
} from "../../../_/_range_error/_func.mts";
import { Byte } from "../../../buffers/byte/mod.mts";
import { ByteOrder } from "../../../buffers/byte_order.mts";
import { Io } from "../../../_internal/io/mod.mts";
import { TypeAlias } from "../../../_internal/type_alias/mod.mts";
import { _SafeIntegerRange } from "../../_/_type/_closed_range/_safe_int_range.mts";
import {
  _safeIntegerRangeContains,
  _safeIntegerRangeOf,
} from "../../_safe_int_range/_func.mts";

export interface Uint<T extends _safeint> {
  get MIN_VALUE(): T;
  get MAX_VALUE(): T;
  get BIT_LENGTH(): _safeint;
  get BYTE_LENGTH(): _safeint;
  get [Symbol.toStringTag](): string;
  fromBytes(bytes: TypeAlias.Bytes, byteOrder?: ByteOrder): T;
  toBytes(
    uint: /* T */ _safeint,
    byteOrder?: ByteOrder,
  ): TypeAlias.Bytes;
  bitwiseAnd(a: /* T */ _safeint, b: /* T */ _safeint): T;
  bitwiseOr(a: /* T */ _safeint, b: /* T */ _safeint): T;
  bitwiseXOr(a: /* T */ _safeint, b: /* T */ _safeint): T;
  //XXX bitwiseNot()
  rotateLeft(value: /* T */ _safeint, offset: _safeint): T;
  //XXX rotateRight()
  truncateFrom(value: _safeint): T;
  saturateFrom(value: _safeint): T;
}

function _extractByte(
  unit: _safeint,
  pos: _safeint,
): _uint8 {
  const x1 = 0x100 ** pos;
  const x2 = (unit >= x1) ? (unit % x1) : unit;
  return Math.trunc(x2 / (0x100 ** (pos - 1))) as _uint8;
}

class _UintImpl<T extends _safeint> implements Uint<T> {
  readonly #bitLength: _safeint; // non-negative integer
  readonly #byteLength: _safeint; // non-negative integer
  readonly #size: _safeint;
  readonly #range: _SafeIntegerRange<T>;

  constructor(bitLength: _safeint) {
    if (
      _isSafeInteger(bitLength) && (bitLength > 0) && (bitLength <= 48) //TODO inrange
    ) {
      this.#bitLength = bitLength;
      this.#byteLength = Math.ceil(bitLength / Byte.BITS);
      this.#size = 2 ** bitLength;
      const min = 0 as T;
      const max = (this.#size - 1) as T;
      this.#range = _safeIntegerRangeOf(min, max);
    } else {
      // コンストラクターは公開しないのでありえない
      throw _Error.Operation.invalid("Unsupported bit length");
    }
  }

  get MIN_VALUE(): T {
    return this.#range[0];
  }

  get MAX_VALUE(): T {
    return this.#range[1];
  }

  get BIT_LENGTH(): _safeint {
    return this.#bitLength;
  }

  get BYTE_LENGTH(): _safeint {
    return this.#byteLength;
  }

  get [Symbol.toStringTag](): string {
    return `Uint${this.#bitLength}`;
  }

  fromBytes(bytes: TypeAlias.Bytes, byteOrder?: ByteOrder): T {
    _assertNonSharedUint8Array(bytes, "Input");
    if (bytes.length !== this.#byteLength) {
      throw _rangeOutOfBounds(this.#byteLength, "The length of input");
    }

    const resolvedByteOrder = Io.resolveByteOrder(byteOrder);

    //XXX 32以下はUint32Arrayにした方が多分速い

    const x = (resolvedByteOrder === ByteOrder.LITTLE_ENDIAN)
      ? [...bytes]
      : [...bytes].reverse();

    let result = x[0];
    for (let i = 1; i < x.length; i++) {
      result += x[i] * (0x100 ** i);
    }

    if (result > this.#range[1]) { // #bitLength % 8 === 0のときは発生しない
      throw _rangeOverflow(this.#range[1], "Input");
    }
    return result as T;
  }

  toBytes(uint: _safeint, byteOrder?: ByteOrder): TypeAlias.Bytes {
    if (_safeIntegerRangeContains(this.#range, uint) !== true) {
      throw _mustBeUintN(this.#bitLength, "Input");
    }

    const resolvedByteOrder = Io.resolveByteOrder(byteOrder);

    if (this.#byteLength === 1) {
      return Uint8Array.of(uint);
    }

    const bytes: Array<_uint8> = [];
    bytes.push((uint % 0x100) as _uint8);
    for (let i = 2; i <= 6; i++) { // 16-48
      if (this.#bitLength >= (Byte.BITS * i)) {
        bytes.push(_extractByte(uint, i));
      }
    }
    return Uint8Array.from(
      (resolvedByteOrder === ByteOrder.LITTLE_ENDIAN) ? bytes : bytes.reverse(),
    );
  }

  #bitwiseOp(
    a: _safeint,
    b: _safeint,
    f: (fa: _safeint, fb: _safeint) => T,
  ): T {
    if (
      (_safeIntegerRangeContains(this.#range, a) &&
        _safeIntegerRangeContains(this.#range, b)) !== true
    ) {
      throw _mustBeUintN(this.#bitLength, "Input");
    }

    if (this.#bitLength < 32) {
      return f(a, b);
    }

    // ビット演算子はInt32で演算されるので符号を除くと31ビットまでしか演算できない
    const aBytes = this.toBytes(a);
    const bBytes = this.toBytes(b);
    const r = new Uint8Array(this.#byteLength);
    for (let i = 0; i < r.length; i++) {
      r[i] = f(aBytes[i], bBytes[i]);
    }
    return this.fromBytes(r);
  }

  #and(a: _safeint, b: _safeint): T {
    return (a & b) as T;
  }

  #or(a: _safeint, b: _safeint): T {
    return (a | b) as T;
  }

  #xOr(a: _safeint, b: _safeint): T {
    return (a ^ b) as T;
  }

  bitwiseAnd(a: _safeint, b: _safeint): T {
    return this.#bitwiseOp(a, b, this.#and);
  }

  bitwiseOr(a: _safeint, b: _safeint): T {
    return this.#bitwiseOp(a, b, this.#or);
  }

  bitwiseXOr(a: _safeint, b: _safeint): T {
    return this.#bitwiseOp(a, b, this.#xOr);
  }

  rotateLeft(value: _safeint, offset: _safeint): T {
    if (_safeIntegerRangeContains(this.#range, value) !== true) {
      throw _mustBeUintN(this.#bitLength, "Input");
    }
    _assertSafeInteger(offset, "Offset");

    const normalizedOffset = _normalizeOffset(offset, this.#bitLength);
    if (normalizedOffset === 0) {
      return value as T;
    }

    if (this.#bitLength < 32) {
      const p1 = value << normalizedOffset;
      const p2 = value >> (this.#bitLength - normalizedOffset);
      return ((p1 | p2) & this.#range[1]) as T;
    }

    // ビット演算子はInt32で演算されるので符号を除くと31ビットまでしか演算できない
    const bs = BigInt(value);
    return Number(
      ((bs << BigInt(normalizedOffset)) |
        (bs >> BigInt(this.#bitLength - normalizedOffset))) &
        BigInt(this.#range[1]),
    ) as T;
    //TODO bigint使うと遅い
  }

  truncateFrom(value: _safeint): T {
    _assertSafeInteger(value, "Input");

    if (_safeIntegerRangeContains(this.#range, value)) {
      return value as T;
    }

    if (value > 0) {
      return (value % this.#size) as T;
    } else {
      return (this.#size + (value % this.#size)) as T;
    }
  }

  saturateFrom(value: _safeint): T {
    _assertSafeInteger(value, "Input");

    return _clampFinite<T>(value, this.#range[0], this.#range[1]);
  }
}

export const Uint6: Uint<_uint6> = new _UintImpl(6);
export const Uint7: Uint<_uint7> = new _UintImpl(7);
export const Uint8: Uint<_uint8> = new _UintImpl(8);
export const Uint16: Uint<_uint16> = new _UintImpl(16);
export const Uint24: Uint<_uint24> = new _UintImpl(24);
export const Uint32: Uint<_uint32> = new _UintImpl(32);
export const Uint48: Uint<_uint48> = new _UintImpl(48);
