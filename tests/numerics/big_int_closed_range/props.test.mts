import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.ClosedRange<bigint>.prototype.minValue", () => {
  const r1 = Numerics.BigIntegerClosedRange.of(-1n, 0n);
  assertStrictEquals(r1.minValue, -1n);
});

Deno.test("Numerics.ClosedRange<bigint>.prototype.maxValue", () => {
  const r1 = Numerics.BigIntegerClosedRange.of(-1n, 0n);
  assertStrictEquals(r1.maxValue, 0n);
});
