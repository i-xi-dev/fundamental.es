import type { _char8 } from "../../../textuals/_/_type/_char_n/_char8.mts";
import type { _uint8 } from "../../../numerics/_/_type/_uint_n/_uint8.mts";
import type { TypeAlias } from "../../../_internal/type_alias/mod.mts";
import { _assertNonSharedUint8Array } from "../../../_/_type/_non_shared_uint8_array.mts";
import { _assertString } from "../../../_/_type/_string.mts";
import {
  _char8FromByte,
  _char8ToByte,
} from "../../../textuals/_char8/func.mts";
import { _Error } from "../../../_common/mod.mts";
import { Text } from "../../../textuals/mod.mts";

// deno-lint-ignore no-control-regex
const _regex = /^[\u0000-\u00FF]*$/; //XXX 共通assertにする

export function _decode(text: string): TypeAlias.Bytes {
  _assertString(text, "Input");
  if (_regex.test(text) !== true) {
    throw _Error.Syntax.mustBeBinaryString("Input");
  }

  return Uint8Array.from(text, (char) => _char8ToByte(char as _char8)); // 第1引数はIterable<コードポイント単位>になるが、0xFF以上は弾いているので問題ない
}

export function _encode(bytes: TypeAlias.Bytes): string {
  _assertNonSharedUint8Array(bytes, "Input");

  return Array.from(bytes, (byte) => _char8FromByte(byte as _uint8)).join(
    Text.EMPTY,
  );
}
