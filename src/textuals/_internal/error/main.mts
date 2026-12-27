//削除

import { RangeException as _x_RangeException } from "../../../_internal/range_error/mod.mts";

// uint16の配列であることが確定しているとき、サロゲートペアではない事を示す用
// （なのでTypeErrorではない）
export function mustBeSurrogatePair(target: string): RangeError {
  return _x_RangeException.of(
    `When ${target} is a pair of values, ${target} must be a surrogate pair`,
  );
} //TODO 呼び出す側が target先頭を大文字にするか小文字にするか考えといけないのはちょっと。
