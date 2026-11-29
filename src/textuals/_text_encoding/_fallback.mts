export const _Fallback = {
  EXCEPTION: "exception",
  REPLACEMENT: "replacement",
} as const;

export type _Fallback = typeof _Fallback[keyof typeof _Fallback];
