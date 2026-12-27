import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.SafeIntegerRange.contains()", () => {
  const r1 = Numerics.SafeIntegerRange.of(-1, 0);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, -2), false);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, -1), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, -0), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, 0), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, 1), false);

  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, -0.5), false);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r1, Number.NaN), false);
  assertStrictEquals(
    Numerics.SafeIntegerRange.contains(r1, "0" as unknown as number),
    false,
  );
  assertStrictEquals(
    Numerics.SafeIntegerRange.contains(r1, 0n as unknown as number),
    false,
  );

  const r2 = Numerics.SafeIntegerRange.of(1, 3);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r2, 0), false);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r2, 1), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r2, 2), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r2, 3), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r2, 4), false);

  const r3 = Numerics.SafeIntegerRange.of(5, 5);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r3, 4), false);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r3, 5), true);
  assertStrictEquals(Numerics.SafeIntegerRange.contains(r3, 6), false);
});
