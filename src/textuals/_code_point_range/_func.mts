import type { _CodeBlock } from "../_/_enum/_code_block.mts";
import type { _codeplane } from "../_/_type/_code_plane/_code_plane.mts";
import type { _codepoint } from "../_/_type_ext/_def/_defs.mts";
import type { _SafeIntegerRange } from "../../numerics/_/_type/_closed_range/_safe_int_range.mts";
import { _assertCodeBlock } from "../_/_type/_code_block.mts";
import { _assertCodePlane } from "../_/_type/_code_plane.mts";
import { _assertCodePoint } from "../_/_type_ext/_code_point.mts";
import { _rangeInvalid } from "../../_/_range_error/_func.mts";
import _codeBlockRanges from "./_code_block_ranges.mts";

export function _codePointRangeOf(
  minValue: _codepoint,
  maxValue: _codepoint,
): _SafeIntegerRange<_codepoint> {
  _assertCodePoint(minValue, "Lower bound of range");
  _assertCodePoint(maxValue, "Upper bound of range");
  if (minValue > maxValue) {
    throw _rangeInvalid();
  }

  return Object.freeze([minValue, maxValue]);
}

export function _codePointRangeFromCodePlane(
  planeNumber: _codeplane,
): _SafeIntegerRange<_codepoint> {
  _assertCodePlane(planeNumber, "Input");

  const minValue = planeNumber * 0x10000;
  const maxValue = minValue + 0xFFFF;
  return [minValue, maxValue];
}

export function _codePointRangeFromCodeBlock(
  blockName: _CodeBlock,
): _SafeIntegerRange<_codepoint> {
  _assertCodeBlock(blockName, "Input");

  return [..._codeBlockRanges[blockName]];
}
