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
import { _isArray } from "../../../collections/_type/_array.mts";
import { _isNumber } from "../../../_/_type/_number.mts";
import { _isUint8 } from "../../../numerics/_/_type/_uint8.mts";
import { Byte } from "../../byte/mod.mts";
import { Text } from "../../../textuals/mod.mts";
import { Uint8 } from "../../../numerics/int_x/uint/mod.mts";
import _Char from "../../../textuals/_char/_enum.mts";
import _CodePoint from "../../../textuals/_code_point/_enum.mts";

export type _PercentOptions = {
  encodeSet?: Array</* _uint8 */ number>;
  spaceAsPlus?: boolean;
};

function* _defaultEncodeSet() {
  for (let i = 0; i <= Uint8.MAX_VALUE; i++) {
    yield i as _uint8;
  }
}

export namespace _PercentOptions {
  export function resolve(
    options?: _PercentOptions,
  ): Required<_PercentOptions> {
    const set: Set<_uint8> = new Set();

    if (_isArray(options?.encodeSet, _isNumber) === true) { //XXX ここで_isUint8で良いのでは
      for (const b of options.encodeSet) {
        if (_isUint8(b) === true) {
          set.add(b);
        }
      }
    }

    const encodeSet = (set.size <= 0) ? [..._defaultEncodeSet()] : [...set];
    return {
      encodeSet,
      spaceAsPlus: (options?.spaceAsPlus === true) &&
        encodeSet.includes(_CodePoint.PLUS_SIGN),
    };
  }
}

const _regex = /^[\u0020-\u007E]*$/; //XXX 共通assertにする

export function _decode(
  text: string,
  options: Required<_PercentOptions>,
): TypeAlias.Bytes {
  _assertString(text, "Input");
  if (_regex.test(text) !== true) {
    throw _Error.Syntax.mustBePercentEncoded("Input");
  }

  const decoded = new Uint8Array(text.length); // 0x20-0x7E以外を含んでいたらエラーにしている為decoded.lengthがtext.lengthより増えることは無い
  const hexRegExp = /^[0-9A-Fa-f]{2}$/;

  let i = 0;
  let j = 0;
  while (i < text.length) {
    const char = text.at(i) as _char8;

    let byte: _uint8;
    if (char === _Char.PERCENT_SIGN) {
      const byteString = text.substring(i + 1, i + 3);
      if (hexRegExp.test(byteString)) {
        byte = Number.parseInt(byteString, 16) as _uint8;
        i = i + 3;
      } else {
        byte = _char8ToByte(char);
        i = i + 1;
      }
    } else if (char === _Char.PLUS_SIGN) {
      if (options.spaceAsPlus === true) {
        byte = _CodePoint.SPACE;
      } else {
        byte = _CodePoint.PLUS_SIGN; // _char8ToByte(char);
      }
      i = i + 1;
    } else {
      byte = _char8ToByte(char);
      i = i + 1;
    }

    decoded[j++] = byte;
  }

  if (decoded.length > j) {
    // return decoded.subarray(0, j);
    return decoded.slice(0, j);
  }
  return decoded;
}

export function _staticDecode(
  text: string,
  options?: _PercentOptions,
): TypeAlias.Bytes {
  return _decode(text, _PercentOptions.resolve(options));
}

export function _encode(
  bytes: TypeAlias.Bytes,
  options: Required<_PercentOptions>,
): string {
  _assertNonSharedUint8Array(bytes, "Input");

  return Array.from(bytes, (byte) => {
    if ((byte === _CodePoint.SPACE) && (options.spaceAsPlus === true)) {
      return _Char.PLUS_SIGN;
    }
    if (
      (byte < _CodePoint.SPACE) ||
      (byte > _CodePoint.TILDE) ||
      (byte === _CodePoint.PERCENT_SIGN) ||
      (options.encodeSet.includes(byte) === true)
    ) {
      return `${_Char.PERCENT_SIGN}${Byte.toString(byte).toUpperCase()}`;
    }
    return _char8FromByte(byte as _uint8);
  }).join(Text.EMPTY);
}

export function _staticEncode(
  bytes: TypeAlias.Bytes,
  options?: _PercentOptions,
): string {
  return _encode(bytes, _PercentOptions.resolve(options));
}
