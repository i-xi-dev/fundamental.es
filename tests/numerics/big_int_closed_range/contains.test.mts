import { assertStrictEquals } from "@std/assert";
import { Numerics } from "../../../src/mod.mts";

Deno.test("Numerics.BigIntegerRange.contains()", () => {
  const r1 = Numerics.BigIntegerRange.of(-1n, 0n);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r1, -2n), false);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r1, -1n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r1, 0n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r1, 1n), false);

  assertStrictEquals(
    Numerics.BigIntegerRange.contains(r1, -0.5 as unknown as bigint),
    false,
  );
  assertStrictEquals(
    Numerics.BigIntegerRange.contains(r1, Number.NaN as unknown as bigint),
    false,
  );
  assertStrictEquals(
    Numerics.BigIntegerRange.contains(r1, "0" as unknown as bigint),
    false,
  );
  assertStrictEquals(
    Numerics.BigIntegerRange.contains(r1, 0 as unknown as bigint),
    false,
  );

  const r2 = Numerics.BigIntegerRange.of(1n, 3n);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r2, 0n), false);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r2, 1n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r2, 2n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r2, 3n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r2, 4n), false);

  const r3 = Numerics.BigIntegerRange.of(5n, 5n);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r3, 4n), false);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r3, 5n), true);
  assertStrictEquals(Numerics.BigIntegerRange.contains(r3, 6n), false);
});
