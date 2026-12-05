import type { _safeint } from "../../numerics/_/_type_alias/_def/_defs.mts";

// export function _rangeMismatch(message: string): RangeError {
//   return new RangeError(message);
// }

export function _rangeOverflow(
  upperLimit: _safeint | bigint,
  target: string,
): RangeError {
  return new RangeError(`${target} must be ${upperLimit} or less`);
}

export function _rangeUnderflow(
  lowerLimit: _safeint | bigint,
  target: string,
): RangeError {
  return new RangeError(`${target} must be ${lowerLimit} or greater`);
}

export function _rangeInvalid(): RangeError {
  return new RangeError(
    `The upper limit of the range must be greater than or equal to the lower limit`,
  );
}
