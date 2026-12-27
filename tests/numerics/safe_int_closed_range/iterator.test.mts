import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";
import { stringifyNumbers } from "../../_.mts";

Deno.test("Numerics.SafeIntegerRange.toIterator()", () => {
  const r1i = Numerics.SafeIntegerRange.toIterator([-1, 0]);
  assertStrictEquals(stringifyNumbers(r1i), "-1,0");

  const r2i = Numerics.SafeIntegerRange.toIterator([1, 3]);
  assertStrictEquals(stringifyNumbers(r2i), "1,2,3");
});
