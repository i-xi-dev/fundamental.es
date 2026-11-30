import type { _codeplane } from "../_/_type/_def/_code_plane.mts";
import type { _codepoint } from "../_/_type_alias/_def/_defs.mts";
import type { _uint16 } from "../../numerics/_/_type_alias/_def/_defs.mts";
import {
  _assertCodePoint,
  _isCodePoint,
} from "../_/_type_alias/_code_point.mts";
// import { _BLOCK_RANGE } from "../code_block/_range.mts";
import { _isUint16 } from "../../numerics/_/_type_alias/_uint16.mts";
import { _TextualException } from "../_internal/error/mod.mts";
import _Char from "../_char/_enum.mts";

import {
  _codePlaneOfCodePoint,
  _codePointFromUint16s,
  _codePointToString,
  _isHighSurrogateCodePoint,
  _isLowSurrogateCodePoint,
  _isSurrogateCodePoint,
} from "../_code_point/_func.mts";

export {
  _codePlaneOfCodePoint as codePlaneOf,
  _codePointFromUint16s as fromUint16s,
  _codePointToString as toString,
  _isHighSurrogateCodePoint as isHighSurrogate,
  _isLowSurrogateCodePoint as isLowSurrogate,
  _isSurrogateCodePoint as isSurrogate,
};

export function toUint16s(
  codePoint: _codepoint,
): [_uint16] | [_uint16, _uint16] {
  _assertCodePoint(codePoint, "Input");
  if (codePoint <= 0xFFFF) {
    return [codePoint];
  }

  const p = codePoint - 0x10000;
  const highSurrogate = (p >> 10) + 0xD800;
  const lowSurrogate = (p & 0x3FF) + 0xDC00;
  return [highSurrogate, lowSurrogate];
}

// -------------------------------------------------------------------
// shortcuts
// -------------------------------------------------------------------

function _inRanges(
  codePoint: _codepoint,
  ranges: Array<[min: _codepoint, max: _codepoint]>,
): boolean {
  if (_isCodePoint(codePoint) !== true) {
    return false;
  }
  return ranges.some((range) =>
    (codePoint >= range[0]) && (codePoint <= range[1])
  );
}

// shortcut of ```CodePointRange.fromCodePlane(_CodePlane.BMP).contains(codePoint)```
export function inBmp(codePoint: _codepoint): boolean {
  return _inRanges(codePoint, [[0, 0xFFFF]]);
}

const _VS: [number, number] = [0xFE00, 0xFE0F];
const _VSS: [number, number] = [0xE0100, 0xE01EF];
const _MONGOLIAN_VS: [number, number] = [0x180B, 0x180F];
export function isVariationSelector(codePoint: _codepoint): boolean {
  return _inRanges(codePoint, [
    _VS,
    _VSS,
    _MONGOLIAN_VS,
  ]);
}
