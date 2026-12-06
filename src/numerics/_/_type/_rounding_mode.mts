export const _RoundingMode = {
  CEIL: "ceil",

  EXPAND: "expand",

  FLOOR: "floor",

  HALF_CEIL: "halfCeil",

  HALF_EVEN: "halfEven",

  HALF_EXPAND: "halfExpand",

  HALF_FLOOR: "halfFloor",

  HALF_TRUNC: "halfTrunc",

  TRUNC: "trunc",
} as const;

export type _RoundingMode = typeof _RoundingMode[keyof typeof _RoundingMode];
