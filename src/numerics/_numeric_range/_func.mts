// import type { _numeric } from "../_/_type_ext/_def/_defs.mts";
// import type { _NumericRange } from "../_/_type/_closed_range/_numeric_range.mts";
// import { _isDouble } from "../../collections/_type/_tuple/_double.mts";

// // A overlaps B
// // B overlaps A
// export function _rangeOverlaps<T extends _numeric>(
//   a: _NumericRange<T>,
//   b: _NumericRange<T>,
// ): boolean {
//   const [aMin, aMax] = a;
//   const [bMin, bMax] = b;
//   return (aMin <= bMax) || (aMax >= bMin);
// }

// // A contains B
// // A isSupersetOf B
// // B within A
// // B isSubsetOf A
// export function _isSuperrange<T extends _numeric>(
//   a: _NumericRange<T>,
//   b: _NumericRange<T>,
// ): boolean {
//   const [aMin, aMax] = a;
//   const [bMin, bMax] = b;
//   return (aMin <= bMin) && (aMax >= bMax);
// }

//XXX
// - disjoint
// - touches (_IntegerRange)
