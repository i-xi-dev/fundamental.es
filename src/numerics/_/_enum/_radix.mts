import { _safeint } from "../_type_ext/_def/_defs.mts";

export const _Radix = {
  BINARY: 2,
  OCTAL: 8,
  DECIMAL: 10,
  HEXADECIMAL: 16,
} as const satisfies Record<string, _safeint>;

export type _Radix = typeof _Radix[keyof typeof _Radix];
