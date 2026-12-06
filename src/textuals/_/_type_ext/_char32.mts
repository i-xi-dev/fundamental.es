import { _isString } from "../../../_/_type/_string.mts";
import { _typeMismatch } from "../../../_/_type_error/_func..mts";

// lone surrogate を許容しない
export function _isChar32(test: string): boolean {
  if (_isString(test) === true) {
    if (test.length === 1) {
      return test.isWellFormed();
    } else if (test.length === 2) {
      return test.isWellFormed() && ([...test].length === 1);
    }
  }
  return false;
}

function _mustBeChar32(target: string): TypeError {
  return _typeMismatch("a well-formed single character", target);
}

export function _assertChar32(test: string, label: string): void {
  if (_isChar32(test) !== true) {
    throw _mustBeChar32(label);
  }
}
