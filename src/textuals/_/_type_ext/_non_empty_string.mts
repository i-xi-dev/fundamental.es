import { _assertString, _isString } from "../../../_/_type/_string.mts";

export function _isNonEmptyString(test: string): boolean {
  return _isString(test) && (test.length > 0);
}

function _mustBeNonEmptyString(target: string): RangeError {
  return new RangeError(
    `${target} must be a \`string\` with a length of at least 1`,
  );
}

export function _assertNonEmptyString(test: string, label: string): void {
  _assertString(test, label);

  if ((test.length > 0) !== true) {
    throw _mustBeNonEmptyString(label);
  }
}
