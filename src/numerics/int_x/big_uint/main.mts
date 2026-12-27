import type {
  _biguint128,
  _biguint64,
  _safeint,
} from "../../_/_type_ext/_def/_defs.mts";
import type { _uint8 } from "../../_/_type/_uint_n/_uint8.mts";
import { _assertBigInteger } from "../../../_/_type/_bigint.mts";
import { _assertNonSharedUint8Array } from "../../../_/_type/_non_shared_uint8_array.mts";
import {
  _assertSafeInteger,
  _isSafeInteger,
} from "../../_/_type_ext/_safe_int.mts";
import { _BigIntegerRange } from "../../_/_type/_closed_range/_big_int_range.mts";
import {
  _bigIntegerRangeContains,
  _bigIntegerRangeOf,
} from "../../_big_int_range/_func.mts";
import { _clampBigInteger } from "../../_big_int/_func.mts";
import { _Error } from "../../../_common/mod.mts";
import { _normalizeOffset } from "../_utils.mts";
import {
  _rangeOutOfBounds,
  _rangeOverflow,
} from "../../../_/_range_error/_func.mts";
import { Byte } from "../../../buffers/byte/mod.mts";
import { ByteOrder } from "../../../buffers/byte_order.mts";
import { Io } from "../../../_internal/io/mod.mts";
import { Type } from "../../../type/mod.mts";
import { TypeAlias } from "../../../_internal/type_alias/mod.mts";

export interface BigUint<T extends bigint> {
  get MIN_VALUE(): T;
  get MAX_VALUE(): T;
  get BIT_LENGTH(): _safeint;
  get BYTE_LENGTH(): _safeint;
  get [Symbol.toStringTag](): string;
  fromBytes(bytes: TypeAlias.Bytes, byteOrder?: ByteOrder): T;
  toBytes(uint: /* T */ bigint, byteOrder?: ByteOrder): TypeAlias.Bytes;
  bitwiseAnd(a: /* T */ bigint, b: /* T */ bigint): T;
  bitwiseOr(a: /* T */ bigint, b: /* T */ bigint): T;
  bitwiseXOr(a: /* T */ bigint, b: /* T */ bigint): T;
  //XXX bitwiseNot()
  rotateLeft(value: /* T */ bigint, offset: _safeint): T;
  //XXX rotateRight()
  truncateFrom(value: bigint): T;
  saturateFrom(value: bigint): T;
}

function _extractByte(unit: bigint, pos: _safeint): _uint8 {
  const x1 = 0x100n ** BigInt(pos);
  const x2 = (unit >= x1) ? (unit % x1) : unit;
  return Math.trunc(Number(x2 / (0x100n ** BigInt(pos - 1)))) as _uint8;
}

class _BigUintImpl<T extends bigint> implements BigUint<T> {
  readonly #bitLength: _safeint; // non-negative integer
  readonly #byteLength: _safeint; // non-negative integer
  readonly #size: bigint;
  readonly #range: _BigIntegerRange<T>;

  constructor(bitLength: _safeint) {
    if (_isSafeInteger(bitLength) && (bitLength > 0)) {
      this.#bitLength = bitLength;
      this.#byteLength = Math.ceil(bitLength / Byte.BITS);
      this.#size = 2n ** BigInt(bitLength);
      const min = 0n as T;
      const max = (this.#size - 1n) as T;
      this.#range = _bigIntegerRangeOf(min, max);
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
    return `BigUint${this.#bitLength}`;
  }

  fromBytes(bytes: TypeAlias.Bytes, byteOrder?: ByteOrder): T {
    _assertNonSharedUint8Array(bytes, "Input");
    if (bytes.length !== this.#byteLength) {
      throw _rangeOutOfBounds(this.#byteLength, "The length of input");
    }

    const resolvedByteOrder = Io.resolveByteOrder(byteOrder);

    const x = (resolvedByteOrder === ByteOrder.LITTLE_ENDIAN)
      ? [...bytes]
      : [...bytes].reverse();

    let result = BigInt(x[0]);
    for (let i = 1; i < x.length; i++) {
      result += BigInt(x[i]) * BigInt(0x100 ** i);
    }

    if (result > this.#range[1]) { // #bitLength % 8 === 0のときは発生しない
      throw _rangeOverflow(this.#range[1], "Input");
    }
    return result as T;
  }

  toBytes(uint: bigint, byteOrder?: ByteOrder): TypeAlias.Bytes {
    if (_bigIntegerRangeContains(this.#range, uint) !== true) {
      throw Type.Exception.mustBeBigUintN(this.#bitLength, "Input");
    }

    const resolvedByteOrder = Io.resolveByteOrder(byteOrder);

    if (this.#byteLength === 1) {
      return Uint8Array.of(Number(uint));
    }

    const bytes: Array<_uint8> = [];
    bytes.push(Number(uint % 0x100n) as _uint8);
    for (let i = 2; i <= 16; i++) { // 16-128 一旦128を上限とする
      if (this.#bitLength >= (Byte.BITS * i)) {
        bytes.push(_extractByte(uint, i));
      }
    }
    return Uint8Array.from(
      (resolvedByteOrder === ByteOrder.LITTLE_ENDIAN) ? bytes : bytes.reverse(),
    );
  }

  #bitwiseOp(
    a: bigint,
    b: bigint,
    f: (fa: bigint, fb: bigint) => T,
  ): T {
    if (
      (_bigIntegerRangeContains(this.#range, a) &&
        _bigIntegerRangeContains(this.#range, b)) !== true
    ) {
      throw Type.Exception.mustBeBigUintN(this.#bitLength, "Input");
    }

    return f(a, b);
  }

  #and(a: bigint, b: bigint): T {
    return (a & b) as T;
  }

  #or(a: bigint, b: bigint): T {
    return (a | b) as T;
  }

  #xOr(a: bigint, b: bigint): T {
    return (a ^ b) as T;
  }

  bitwiseAnd(a: bigint, b: bigint): T {
    return this.#bitwiseOp(a, b, this.#and);
  }

  bitwiseOr(a: bigint, b: bigint): T {
    return this.#bitwiseOp(a, b, this.#or);
  }

  bitwiseXOr(a: bigint, b: bigint): T {
    return this.#bitwiseOp(a, b, this.#xOr);
  }

  rotateLeft(value: bigint, offset: _safeint): T {
    if (_bigIntegerRangeContains(this.#range, value) !== true) {
      throw Type.Exception.mustBeBigUintN(this.#bitLength, "Input");
    }
    _assertSafeInteger(offset, "Offset");

    const normalizedOffset = _normalizeOffset(offset, this.#bitLength);
    if (normalizedOffset === 0) {
      return value as T;
    }

    const bigIntOffset = BigInt(normalizedOffset);
    const p1 = value << bigIntOffset;
    const p2 = value >> (BigInt(this.#bitLength) - bigIntOffset);
    return ((p1 | p2) & this.#range[1]) as T;
  }

  truncateFrom(value: bigint): T {
    _assertBigInteger(value, "Input");

    return BigInt.asUintN(this.#bitLength, value) as T;
  }

  saturateFrom(value: bigint): T {
    // _assertBigInteger(value, "Input"); _clampBigIntegerで実施
    return _clampBigInteger<T>(
      value,
      this.#range[0],
      this.#range[1],
    );
  }
}

export const BigUint64: BigUint<_biguint64> = new _BigUintImpl(64);
export const BigUint128: BigUint<_biguint128> = new _BigUintImpl(128);
