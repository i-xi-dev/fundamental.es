export type { _char7 as char7 } from "./_/_type/_char_n/_char7.mts";
export type { _char8 as char8 } from "./_/_type/_char_n/_char8.mts";
export type { _codeplane as codeplane } from "./_/_type/_code_plane/_code_plane.mts";

export { _CodeBlock } from "./_/_enum/_code_block.mts";

export {
  _assertChar7 as assertChar7,
  _isChar7 as isChar7,
} from "./_/_type/_char7.mts";

export {
  _assertChar8 as assertChar8,
  _isChar8 as isChar8,
} from "./_/_type/_char8.mts";

export {
  _assertChar16 as assertChar16,
  _isChar16 as isChar16,
} from "./_/_type_ext/_char16.mts";

export {
  _assertChar32 as assertChar32,
  _isChar32 as isChar32,
} from "./_/_type_ext/_char32.mts";

export {
  _assertCodePlane as assertCodePlane,
  _isCodePlane as isCodePlane,
} from "./_/_type/_code_plane.mts";

export {
  _assertCodePoint as assertCodePoint,
  _isCodePoint as isCodePoint,
} from "./_/_type_ext/_code_point.mts";

import _CharValues from "./_char/_enum.mts";
export { _CharValues as Char };

import { _char8FromByte, _char8ToByte } from "./_char8/func.mts";
export const Char8 = {
  fromByte: _char8FromByte,
  toByte: _char8ToByte,
};

import { _char16FromUint16, _char16ToUint16 } from "./_char16/_func.mts";
export const Char16 = {
  fromUint16: _char16FromUint16,
  toUint16: _char16ToUint16,
};

import {
  _char32FromBytes,
  _char32FromCodePoint,
  _char32FromUint16s,
  _char32ToBytes,
  _char32ToCodePoint,
  _char32ToUint16s,
} from "./_char32/_func.mts";
export const Char32 = {
  fromBytes: _char32FromBytes,
  fromCodePoint: _char32FromCodePoint,
  fromUint16s: _char32FromUint16s,
  toBytes: _char32ToBytes,
  toCodePoint: _char32ToCodePoint,
  toUint16s: _char32ToUint16s,
};

import _CodePlaneValues from "./_code_plane/_enum.mts";
export { _CodePlaneValues as CodePlane };

import _CodePointValues from "./_code_point/_enum.mts";
import {
  _codePlaneOfCodePoint,
  _codePointFromUint16s,
  _codePointToString,
  _codePointToUint16s,
  _inBmp,
  _isHighSurrogateCodePoint,
  _isLowSurrogateCodePoint,
  _isSurrogateCodePoint,
  _isVariationSelectorCodePoint,
} from "./_code_point/_func.mts";
export const CodePoint = {
  ..._CodePointValues,
  codePlaneOf: _codePlaneOfCodePoint,
  fromUint16s: _codePointFromUint16s,
  toString: _codePointToString,
  toUint16s: _codePointToUint16s,
  inBmp: _inBmp,
  isHighSurrogate: _isHighSurrogateCodePoint,
  isLowSurrogate: _isLowSurrogateCodePoint,
  isSurrogate: _isSurrogateCodePoint,
  isVariationSelector: _isVariationSelectorCodePoint,
};

import * as _codePointRange from "./_code_point_range/_func.mts";
// import * as _safeIntegerRange from "../numerics/_safe_int_range/_func.mts";
export namespace CodePointRange {
  export const of = _codePointRange._codePointRangeOf;
  // export const contains = _safeIntegerRange._safeIntegerRangeContains;
  // export const equals = _safeIntegerRange._safeIntegerRangeEquals;
  // export const sizeOf = _safeIntegerRange._sizeOfSafeIntegerRange;
  // export const toArray = _safeIntegerRange._safeIntegerRangeToArray;
  // export const toIterator = _safeIntegerRange._safeIntegerRangeToIterator;
  // export const toSet = _safeIntegerRange._safeIntegerRangeToSet;
  export const fromCodeBlock = _codePointRange._codePointRangeFromCodeBlock;
  export const fromCodePlane = _codePointRange._codePointRangeFromCodePlane;
}

// -------------------------------------------------------------------

//TODO

// export { CodeBlock } from "./code_block/mod.mts";
export { Encoding } from "./text_encoding/mod.mts";
export { Text } from "./text/mod.mts";

export * from "./rune_info.mts";
