import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.SafeIntegerRange.prototype.minValue", () => {
  const r1 = Numerics.SafeIntegerRange.of(-1, 0);
  assertStrictEquals(r1.minValue, -1);
});

Deno.test("Numerics.SafeIntegerRange.prototype.maxValue", () => {
  const r1 = Numerics.SafeIntegerRange.of(-1, 0);
  assertStrictEquals(r1.maxValue, 0);
});
