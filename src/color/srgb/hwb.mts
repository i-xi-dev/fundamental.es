import type { _finite } from "../../numerics/_/_type_alias/_def/_defs.mts";
import { _clampFinite } from "../../numerics/_internal/common.mts";
import { _Hsl } from "./hsl.mts";
import { _isNonNullObject } from "../../_/_type/_non_null_object.mts";
import { _RgbComponents, RgbComponents } from "../rgb_components.mts";
import { _SRgbRgb } from "./_rgb.mts";
import { _typeMismatch } from "../../_/_type_error/_func..mts";
import { Angle } from "../../geometrics/mod.mts";

const _W_MIN = 0;

const _W_MAX = 1;

const _B_MIN = 0;

const _B_MAX = 1;

export type Hwb = {
  h: _finite;
  w: _finite;
  b: _finite;
};

export namespace _Hwb {
  export function is(test: unknown): test is Hwb {
    if (_isNonNullObject(test) === true) {
      if (("h" in test) && ("w" in test) && ("b" in test)) {
        return Number.isFinite(test.h) &&
          Number.isFinite(test.w) &&
          Number.isFinite(test.b);
      }
    }

    return false;
  }

  export function assert(test: unknown, label: string): asserts test is Hwb {
    if (is(test) !== true) {
      throw _typeMismatch(
        "an object with the `number`-type properties `h`, `w`, and `b`",
        label,
      );
    }
  }

  export function normalize(hsl: Hwb): Hwb {
    // 型チェック済みであるものとする

    return {
      h: Angle.Degrees.normalize(hsl.h),
      w: _clampFinite(hsl.w, _W_MIN, _W_MAX),
      b: _clampFinite(hsl.b, _B_MIN, _B_MAX),
    };
  }

  export function fromRgbComponents(rgb: RgbComponents): Hwb {
    const { h } = _Hsl.fromRgbComponents(rgb);
    const { r, g, b } = _SRgbRgb.normalize(rgb);

    const w = Math.min(r, g, b);
    const blackness = 1 - Math.max(r, g, b);
    return { h, w, b: blackness };
  }

  export function toRgbComponents(hwb: Hwb): RgbComponents {
    // 型チェック済みであるものとする

    const { h, w, b } = normalize(hwb);

    if (w + b >= 1) {
      const g = w / (w + b);
      return {
        r: g,
        g: g,
        b: g,
      };
    }

    const rgb = _Hsl.toRgbComponents({ h, s: 1, l: 0.5 });
    return {
      r: (rgb.r * (1 - w - b)) + w,
      g: (rgb.g * (1 - w - b)) + w,
      b: (rgb.b * (1 - w - b)) + w,
    };
  }
}
