import type { _safeint } from "../../numerics/_/_type_ext/_def/_defs.mts";
import { _assertUint8 } from "../../numerics/_/_type/_uint8.mts";
import { _Radix } from "../../numerics/_/_type/_radix.mts";

/** Bits per byte */
export const BITS = 8;

// export type ToStringOptions = {
//   radix?: _Radix;
//   upperCase?: boolean;
//   minLength?: _safeint;
// };

// const _minPaddedLength = {
//   [_Radix.BINARY]: 8,
//   [_Radix.OCTAL]: 3,
//   [_Radix.DECIMAL]: 3,
//   [_Radix.HEXADECIMAL]: 2,
// } as const satisfies Record<_Radix, _safeint>;

// function _resolveToStringOptions(
//   options?: ToStringOptions,
// ): Required<ToStringOptions> {
//   const radix = Object.values(_Radix).includes(options?.radix as _Radix)
//     ? options!.radix!
//     : _Radix.HEXADECIMAL;
//   const upperCase = options?.upperCase === true;
//   let minLength = (_isNumber(options?.minLength) &&
//       SafeInteger.isNonNegative(options.minLength))
//     ? options.minLength
//     : 0;
//   minLength = Math.max(minLength, _minPaddedLength[radix]);
//
//   return { radix, upperCase, minLength };
// }

export function toString(byte: _safeint): string {
  _assertUint8(byte, "Input");

  // const resolvedOptions = _resolveToStringOptions(options);
  // let str = byte.toString(resolvedOptions.radix);
  // if (resolvedOptions.upperCase === true) {
  //   str = str.toUpperCase();
  // }
  // return str.padStart(resolvedOptions.minLength, Char8.DIGIT_ZERO);

  return byte.toString(_Radix.HEXADECIMAL).padStart(
    2,
    "0", /*TODO  Char8.DIGIT_ZERO */
  );
}

// function _isFormatMatch(radix: _Radix, test: string): boolean {
//   switch (radix) {
//     case _Radix.BINARY:
//       return /^[01]+$/.test(test);
//     case _Radix.OCTAL:
//       return /^[0-7]+$/.test(test);
//     case _Radix.DECIMAL:
//       return /^[0-9]+$/.test(test);
//     default:
//       return /^[0-9A-Fa-f]+$/.test(test);
//   }
// }

// export function fromString(str: string): _uint8 {
//   _assertString(input, "Input");
//   _assertNonEmptyString(str, "Input");
//
//   const { radix } = _resolveFromStringOptions(options);
//
//   if (_isFormatMatch(radix, str) !== true) {
//     throw new Error("TODO");
//   }
//
//   return Number.parseInt(str, radix) as _uint8;
// }
