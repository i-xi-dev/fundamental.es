import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.BigIntegerRange.prototype.minValue", () => {
  const r1 = Numerics.BigIntegerRange.of(-1n, 0n);
  assertStrictEquals(r1.minValue, -1n);
});

Deno.test("Numerics.BigIntegerRange.prototype.maxValue", () => {
  const r1 = Numerics.BigIntegerRange.of(-1n, 0n);
  assertStrictEquals(r1.maxValue, 0n);
});
