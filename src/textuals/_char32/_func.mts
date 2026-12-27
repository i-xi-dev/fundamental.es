import type { _char32, _codepoint } from "../_/_type_ext/_def/_defs.mts";
import type { _uint16 } from "../../numerics/_/_type_ext/_def/_defs.mts";
import { _assertChar32, _isChar32 } from "../_/_type_ext/_char32.mts";
import {
  _assertNonSurrogateCodePoint,
  _isNonSurrogateCodePoint,
} from "../_/_type_ext/_non_surrogate_code_point.mts";
import { _assertUint8Array } from "../../_/_type/_uint8_array.mts";
import { _isArray } from "../../collections/_type/_array.mts";
import { _isUint16 } from "../../numerics/_/_type_ext/_uint16.mts";
import {
  _rangeOverflow,
  _rangeUnderflow,
} from "../../_/_range_error/_func.mts";
import { _utf8Decode, _utf8Encode } from "../_utf_8/_func.mts";
import { RangeException as _x_RangeException } from "../../_internal/range_error/mod.mts";
import { _TextualException as _x_TextualException } from "../_internal/error/mod.mts";
import { TypeAlias as _x_TypeAlias } from "../../_internal/type_alias/mod.mts";

// 孤立サロゲートを許容しない

export function _char32FromCodePoint(codePoint: _codepoint): _char32 {
  _assertNonSurrogateCodePoint(codePoint, "Input");
  return String.fromCodePoint(codePoint);
}

export function _char32ToCodePoint(char: _char32): _codepoint {
  _assertChar32(char, "Input");
  return char.codePointAt(0)!;
}

export function _char32FromBytes(bytes: Uint8Array<ArrayBufferLike>): _char32 {
  _assertUint8Array(bytes, "Input");
  if ((bytes.byteLength > 0) && (bytes.byteLength <= 4)) {
    let t: string;
    try {
      t = _utf8Decode(bytes, { fallback: "exception", noRemoveBom: true });
    } catch {
      throw _x_RangeException.of(
        "Input must be a valid UTF-8 encoded byte sequence",
      );
    }
    if (_isChar32(t) === true) {
      return t;
    }
    throw _x_RangeException.of(
      "Input must be a valid UTF-8 encoded byte sequence representing a well-formed single character",
    );
  }
  throw _x_RangeException.of(
    "Input must be a byte sequence consisting of 1 to 4 bytes",
  );
}

// byteLengthは1～4になる
export function _char32ToBytes(char: _char32): Uint8Array<ArrayBuffer> {
  _assertChar32(char, "Input");
  return _utf8Encode(char, { allowMalformed: true }); // 孤立サロゲートは_assertChar32で弾いているのでallowMalformedはtrueで良い
}

//XXX fromUint16s(...charCodes) の方が良いか？
export function _char32FromUint16s(
  charCodes:
    /* [_uint16] | [_uint16, _uint16] */
    Array<_uint16>,
): _char32 {
  if (_isArray(charCodes) && charCodes.every((c) => _isUint16(c))) {
    if (charCodes.length <= 0) {
      throw _rangeUnderflow(1, "The length of input");
    } else if (charCodes.length > 2) {
      throw _rangeOverflow(2, "The length of input");
    }

    if (charCodes.length === 1) {
      const [charCode] = charCodes;
      if (_isNonSurrogateCodePoint(charCode) === false) {
        throw _x_RangeException.of("Input must not be a lone surrogate");
      }
      return String.fromCharCode(charCode);
    }

    const result = String.fromCharCode(...charCodes);
    if (_isChar32(result) === true) {
      return result;
    }
    throw _x_TextualException.mustBeSurrogatePair("input");
  } else {
    throw _x_TypeAlias.Exception.mustBeArrayOfUintN(16, "Input");
  }
}

export function _char32ToUint16s(
  char: _char32,
): [_uint16] | [_uint16, _uint16] {
  _assertChar32(char, "Input");

  const codePoint = char.codePointAt(0)!;
  if (codePoint <= 0xFFFF) {
    return [codePoint];
  }

  return [char.charCodeAt(0), char.charCodeAt(1)];
}
