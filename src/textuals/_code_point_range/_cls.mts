import type { _codepoint } from "../_/_type_ext/_def/_defs.mts";
import type { _safeint } from "../../numerics/_/_type_ext/_def/_defs.mts";
import { _assertCodeBlock } from "../_/_type/_code_block.mts";
import { _assertCodePlane } from "../_/_type/_code_plane.mts";
import { _assertCodePoint, _isCodePoint } from "../_/_type_ext/_code_point.mts";
import { _ClosedRangeBase } from "../../numerics/_closed_range_base/_cls.mts";
import { _CodeBlock } from "../_/_enum/_code_block.mts";
import { _codeplane } from "../_/_type/_def/_code_plane.mts";
import _codeBlockRanges from "./_code_block_ranges.mts";

export class _CodePointRange extends _ClosedRangeBase<_codepoint, _safeint> {
  protected constructor(minValue: _codepoint, maxValue: _codepoint) {
    super(minValue, maxValue);
  }

  static of(minValue: _codepoint, maxValue: _codepoint): _CodePointRange {
    _assertCodePoint(minValue, "Lower bound of range");
    _assertCodePoint(maxValue, "Upper bound of range");

    return new _CodePointRange(minValue, maxValue);
  }

  static fromCodePlane(planeNumber: _codeplane): _CodePointRange {
    _assertCodePlane(planeNumber, "Input");

    const minValue = planeNumber * 0x10000;
    const maxValue = minValue + 0xFFFF;
    return new _CodePointRange(minValue, maxValue);
  }

  static fromCodeBlock(blockName: _CodeBlock): _CodePointRange {
    _assertCodeBlock(blockName, "Input");

    const [minValue, maxValue] = _codeBlockRanges[blockName];
    return new _CodePointRange(minValue, maxValue);
  }

  override get size(): _safeint {
    return this.maxValue - this.minValue + 1;
  }

  override contains(test: _safeint): boolean {
    return _isCodePoint(test) && (test >= this.minValue) &&
      (test <= this.maxValue);
  }
}
