import type { _char8 } from "./_char_n/_char8.mts";
import { _isString } from "../../../_/_type/_string.mts";
import { _typeMismatch } from "../../../_/_type_error/_func..mts";

// deno-lint-ignore no-control-regex
const _char8Regex = /^[\u0000-\u00FF]$/;
export function _isChar8(test: unknown): test is _char8 {
  return _isString(test) && _char8Regex.test(test);
}

function _mustBeChar8(target: string): TypeError {
  return _typeMismatch(
    "a single character with a code point of `0xFF` or lower",
    target,
  );
}

export function _assertChar8(
  test: unknown,
  label: string,
): asserts test is _char8 {
  if (_isChar8(test) !== true) {
    throw _mustBeChar8(label);
  }
}
