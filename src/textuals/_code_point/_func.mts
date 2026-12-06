import type { _codeplane } from "../_/_type/_def/_code_plane.mts";
import type { _codepoint } from "../_/_type_alias/_def/_defs.mts";
import type { _uint16 } from "../../numerics/_/_type_alias/_def/_defs.mts";
import {
  _assertCodePoint,
  _isCodePoint,
} from "../_/_type_alias/_code_point.mts";
import { _inNumericRange } from "../../_/_.mts";
import { _isUint16 } from "../../numerics/_/_type_alias/_uint16.mts";
import {
  _rangeOverflow,
  _rangeUnderflow,
} from "../../_/_range_error/_func.mts";
import { _TextualException as __TextualException } from "../_internal/error/mod.mts";
import { Radix as __Radix } from "../../numerics/radix.mts";
import { RangeException as __RangeException } from "../../_internal/range_error/mod.mts";
import { TypeAlias as __TypeAlias } from "../../_internal/type_alias/mod.mts";
import _Char from "../_char/_enum.mts";

export function _codePointToString(codePoint: _codepoint): string {
  _assertCodePoint(codePoint, "Input");
  const hex = codePoint.toString(__Radix.HEXADECIMAL);
  return `U+${hex.toUpperCase().padStart(4, _Char.DIGIT_ZERO)}`;
}

export function _codePlaneOfCodePoint(codePoint: _codepoint): _codeplane {
  _assertCodePoint(codePoint, "Input");
  return Math.trunc(codePoint / 0x10000) as _codeplane;
}

// export function _codeBlockOfCodePoint(codePoint: _codepoint): string {
//   _assertCodePoint(codePoint, "Input");
//   for (const [blockName, range] of Object.entries(_BLOCK_RANGE)) {
//     if ((codePoint >= range[0]) && (codePoint <= range[1])) {
//       return blockName;
//     }
//   }
//   return "No_Block";
// }

/** U+D800 */
const _HIGH_SURROGATE_MIN = 0xD800;
const _HIGH_SURROGATE_MAX = 0xDBFF;
const _LOW_SURROGATE_MIN = 0xDC00;
const _LOW_SURROGATE_MAX = 0xDFFF;

export function _isHighSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _HIGH_SURROGATE_MIN, _HIGH_SURROGATE_MAX);
}

export function _isLowSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _LOW_SURROGATE_MIN, _LOW_SURROGATE_MAX);
}

export function _isSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _HIGH_SURROGATE_MIN, _LOW_SURROGATE_MAX);
}

const _VS_MIN = 0xFE00;
const _VS_MAX = 0xFE0F;
const _VSS_MIN = 0xE0100;
const _VSS_MAX = 0xE01EF;
const _MONGOLIAN_VS_MIN = 0x180B;
const _MONGOLIAN_VS_MAX = 0x180F;

export function _isVariationSelectorCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _VS_MIN, _VS_MAX) ||
    _inNumericRange(codePoint, _VSS_MIN, _VSS_MAX) ||
    _inNumericRange(codePoint, _MONGOLIAN_VS_MIN, _MONGOLIAN_VS_MAX);
}

const _BMP_MIN = 0;
const _BMP_MAX = /*TODO _Uint16.MAX_VALUE */ 0xFFFF;

export function _inBmp(codePoint: _codepoint): boolean {
  return _inNumericRange(codePoint, _BMP_MIN, _BMP_MAX);
}

//TODO _fromBytes
//TODO inPlane(s) IntegerRangeを作れば良いだけでは

//TODO export function _codePointToBytes(codePoint: _codepoint): TypeAlias.Bytes {
//   _assertCodePoint(codePoint, "Input");

//   if (codePoint < 0x80) {
//     return Uint8Array.of(codePoint);
//   } else if (codePoint < 0x800) {
//   } else if (codePoint < 0x10000) {
//   } else {
//   }
// }

//XXX fromUint16s(...charCodes) の方が良いか？
export function _codePointFromUint16s(
  charCodes:
    /* [_uint16] | [_uint16, _uint16] */
    Array<_uint16>,
): _codepoint {
  if (Array.isArray(charCodes) && charCodes.every((c) => _isUint16(c))) {
    if (charCodes.length <= 0) {
      throw _rangeUnderflow(1, "The length of input");
    } else if (charCodes.length > 2) {
      throw _rangeOverflow(2, "The length of input");
    }

    if (charCodes.length === 1) {
      return charCodes[0];
    }

    const [h, l] = charCodes;
    if (_isHighSurrogateCodePoint(h) && _isLowSurrogateCodePoint(l)) {
      return ((h - _HIGH_SURROGATE_MIN) << 10) +
        (l - _LOW_SURROGATE_MIN) +
        0x10000;
    }

    throw __TextualException.mustBeSurrogatePair("input");
  } else {
    throw __TypeAlias.Exception.mustBeArrayOfUintN(16, "Input");
  }
}

export function _codePointToUint16s(
  codePoint: _codepoint,
): [_uint16] | [_uint16, _uint16] {
  _assertCodePoint(codePoint, "Input");
  if (codePoint <= _BMP_MAX) {
    return [codePoint];
  }

  const p = codePoint - (_BMP_MAX + 1);
  const highSurrogate = (p >> 10) + _HIGH_SURROGATE_MIN;
  const lowSurrogate = (p & 0x3FF) + _LOW_SURROGATE_MIN;
  return [highSurrogate, lowSurrogate];
}
