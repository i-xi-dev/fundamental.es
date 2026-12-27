import type { _char8 } from "../_/_type/_char_n/_char8.mts";
import type { _uint8 } from "../../numerics/_/_type/_uint_n/_uint8.mts";
import { _assertChar8 } from "../_/_type/_char8.mts";
import { _assertUint8 } from "../../numerics/_/_type/_uint8.mts";

export function _char8FromByte(byte: /* _uint8 */ number): _char8 {
  _assertUint8(byte, "Input");
  return String.fromCharCode(byte) as _char8;
}

export function _char8ToByte(char: /* _char8 */ string): _uint8 {
  _assertChar8(char, "Input");
  return char.charCodeAt(0) as _uint8;
}
