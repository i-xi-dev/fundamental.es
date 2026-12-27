import { assertStrictEquals, assertThrows } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.BigIntegerRange.of()", () => {
  const r1 = Numerics.BigIntegerRange.of(1n, 4n);
  assertStrictEquals(r1[0], 1n);
  assertStrictEquals(r1[1], 4n);
});

Deno.test("Numerics.BigIntegerRange.of() - error", () => {
  assertThrows(
    () => {
      Numerics.BigIntegerRange.of(1 as unknown as bigint, 4n);
    },
    TypeError,
    "Lower bound of range must be a `bigint`",
  );

  assertThrows(
    () => {
      Numerics.BigIntegerRange.of(1n, 4 as unknown as bigint);
    },
    TypeError,
    "Upper bound of range must be a `bigint`",
  );

  assertThrows(
    () => {
      Numerics.BigIntegerRange.of(1n, 0n);
    },
    RangeError,
    "The upper limit of the range must be greater than or equal to the lower limit",
  );
});
