import type { _codeplane } from "../_/_type/_def/_code_plane.mts";
import type { _codepoint } from "../_/_type_alias/_def/_defs.mts";
import type { _uint16 } from "../../numerics/_/_type_alias/_def/_defs.mts";
import {
  _assertCodePoint,
  _isCodePoint,
} from "../_/_type_alias/_code_point.mts";
import { _inNumericRange } from "../../_/_.mts";
import { _isUint16 } from "../../numerics/_/_type_alias/_uint16.mts";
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

/** U+D800 */
const _MIN_HIGH_SURROGATE = 0xD800;
const _MAX_HIGH_SURROGATE = 0xDBFF;
const _MIN_LOW_SURROGATE = 0xDC00;
const _MAX_LOW_SURROGATE = 0xDFFF;

export function _isHighSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _MIN_HIGH_SURROGATE, _MAX_HIGH_SURROGATE);
}

export function _isLowSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _MIN_LOW_SURROGATE, _MAX_LOW_SURROGATE);
}

export function _isSurrogateCodePoint(codePoint: _codepoint): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return _inNumericRange(codePoint, _MIN_HIGH_SURROGATE, _MAX_LOW_SURROGATE);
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
      throw __RangeException.lengthTooShort("Input", 1);
    } else if (charCodes.length > 2) {
      throw __RangeException.lengthTooLong("Input", 2);
    }

    if (charCodes.length === 1) {
      return charCodes[0];
    }

    const [h, l] = charCodes;
    if (_isHighSurrogateCodePoint(h) && _isLowSurrogateCodePoint(l)) {
      return ((h - _MIN_HIGH_SURROGATE) << 10) +
        (l - _MIN_LOW_SURROGATE) +
        0x10000;
    }

    throw __TextualException.mustBeSurrogatePair("input");
  } else {
    throw __TypeAlias.Exception.mustBeArrayOfUintN(16, "Input");
  }
}
