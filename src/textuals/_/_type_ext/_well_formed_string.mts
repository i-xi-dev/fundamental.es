import { _assertString, _isString } from "../../../_/_type/_string.mts";

export function _isWellFormedString(test: string): boolean {
  return _isString(test) && test.isWellFormed();
}

function _mustBeWellFormedString(target: string): RangeError {
  return new RangeError(`${target} must be a well-formed \`string\``);
}

export function _assertWellFormedString(test: string, label: string): void {
  _assertString(test, label);

  if (test.isWellFormed() !== true) {
    throw _mustBeWellFormedString(label);
  }
}
