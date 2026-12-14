import { assertStrictEquals, assertThrows } from "@std/assert";
import { Textuals } from "../../../src/mod.mts";

const { CodePointRange } = Textuals;

Deno.test("Textuals.CodePointRange.of()", () => {
  const p0 = CodePointRange.of(0, 0x10FFFF);
  assertStrictEquals(p0.minValue, 0);
  assertStrictEquals(p0.maxValue, 0x10FFFF);

  const p1 = CodePointRange.of(3, 5);
  assertStrictEquals(p1.minValue, 3);
  assertStrictEquals(p1.maxValue, 5);

  const p2 = CodePointRange.of(7, 7);
  assertStrictEquals(p2.minValue, 7);
  assertStrictEquals(p2.maxValue, 7);

  assertThrows(
    () => {
      CodePointRange.of(-1, 0x10FFFF);
    },
    TypeError,
    "Lower bound of range must be a Unicode code point of type `number`",
  );

  assertThrows(
    () => {
      CodePointRange.of(0, 0x110000 as 0);
    },
    TypeError,
    "Upper bound of range must be a Unicode code point of type `number`",
  );

  assertThrows(
    () => {
      CodePointRange.of(5, 4);
    },
    RangeError,
    "The upper limit of the range must be greater than or equal to the lower limit",
  );
});
