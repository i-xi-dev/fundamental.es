import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.ClosedRange<number>.prototype.minValue", () => {
  const r1 = Numerics.SafeIntegerClosedRange.of(-1, 0);
  assertStrictEquals(r1.minValue, -1);
});

Deno.test("Numerics.ClosedRange<number>.prototype.maxValue", () => {
  const r1 = Numerics.SafeIntegerClosedRange.of(-1, 0);
  assertStrictEquals(r1.maxValue, 0);
});
