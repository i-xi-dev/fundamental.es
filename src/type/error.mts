import type { _safeint } from "../numerics/_/_type_alias/_def/_defs.mts";
import { _typeMismatch } from "../_/_type_error/_func..mts";

export function mustBeBigUintN(
  bits: _safeint,
  target: string,
): TypeError {
  return _typeMismatch(
    `a ${bits}-bit unsigned integer of type \`bigint\``,
    target,
  );
}
