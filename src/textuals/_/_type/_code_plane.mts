import type { _codeplane } from "./_code_plane/_code_plane.mts";
import { _inNumericRange } from "../../../_/_.mts";
import { _typeMismatch } from "../../../_/_type_error/_func..mts";

export function _isCodePlane(test: unknown): test is _codeplane {
  return Number.isSafeInteger(test) && _inNumericRange(test as number, 0, 16);
}

function _mustBeCodePlane(target: string): TypeError {
  return _typeMismatch(`a Unicode plane of type \`number\``, target);
}

export function _assertCodePlane(
  test: unknown,
  label: string,
): asserts test is _codeplane {
  if (_isCodePlane(test) !== true) {
    throw _mustBeCodePlane(label);
  }
}
