import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";
import { stringifyNumbers } from "../../_.mts";

Deno.test("Numerics.BigIntegerRange.toIterator()", () => {
  const r1i = Numerics.BigIntegerRange.toIterator([-1n, 0n]);
  assertStrictEquals(stringifyNumbers(r1i), "-1,0");

  const r2i = Numerics.BigIntegerRange.toIterator([1n, 3n]);
  assertStrictEquals(stringifyNumbers(r2i), "1,2,3");
});
