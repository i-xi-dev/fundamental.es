import type { _safeint } from "../../numerics/_/_type_alias/_def/_defs.mts";

// range-overflow, length-too-long
export function _rangeOverflow(
  upperLimit: _safeint | bigint,
  target: string,
): RangeError {
  return new RangeError(`${target} must be ${upperLimit} or less`);
}

// range-underflow, length-too-short
export function _rangeUnderflow(
  lowerLimit: _safeint | bigint,
  target: string,
): RangeError {
  return new RangeError(`${target} must be ${lowerLimit} or greater`);
}

// 妥当なインデックスが1つしかない場合のoverflowまたはunderflow //XXX 命名が良くないか
export function _rangeOutOfBounds(
  expectedIndex: _safeint | bigint,
  target: string,
): RangeError {
  return new RangeError(`${target} must be ${expectedIndex}`);
}

// 範囲生成や範囲指定で、上限が下限より小さい場合
export function _rangeInvalid(): RangeError {
  return new RangeError(
    `The upper limit of the range must be greater than or equal to the lower limit`,
  );
}
