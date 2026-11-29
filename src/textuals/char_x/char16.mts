import type { _char16 } from "../_/_type_alias/_def/_defs.mts";
import type { _uint16 } from "../../numerics/_/_type_alias/_def/_defs.mts";
import { _assertChar16 } from "../_/_type_alias/_char16.mts";
import { _assertUint16 } from "../../numerics/_/_type_alias/_uint16.mts";
import { _TextualException } from "../_internal/error/mod.mts";

// 孤立サロゲートを許容するが、
// 孤立サロゲートはUTF-8符号化/復号 は出来ないので、fromBytes/toBytesでは孤立サロゲートはエラーになる

// 必要ないでしょ
// export function fromBytes(bytes: TypeAlias.Bytes): _char16 {
//   _assertNonSharedUint8Array(bytes, "Input");
//   if (bytes.byteLength < 1) {
//     throw 長さ1以上
//   } else if  (bytes.byteLength > 3) {
//     throw 長さ3以下（長さ4はU+10000以上。Char16範囲外）
//   }
//
//   return _utf8Decode(bytes, { fallback: _Fallback.REPLACEMENT, noRemoveBom: true }); 不正シーケンスでU+FFFDになる場合エラーにする
// }

// 必要ないでしょ
// // byteLengthは1～2になる
// export function toBytes(char: _char16): TypeAlias.Bytes {
//   _assertChar16(char, "Input");
//   if (char.isWellFormed() !== true) {
//     throw _TextualException.mustBeWellFormedString("Input");
//   }
//   return _utf8Encode(char, { allowMalformed: true });
// }

export function fromUint16(charCode: _uint16): _char16 {
  _assertUint16(charCode, "Input");
  return String.fromCharCode(charCode); // as _char16;
}

export function toUint16(char: _char16): _uint16 {
  _assertChar16(char, "Input");
  return char.charCodeAt(0); // as _uint16;
}
