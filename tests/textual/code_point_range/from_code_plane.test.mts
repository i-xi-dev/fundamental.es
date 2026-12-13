import { assertStrictEquals, assertThrows } from "@std/assert";
import { Textuals } from "../../../src/mod.mts";

const { CodePointRange } = Textuals;

Deno.test("Textuals.CodePointRange.fromCodePlane()", () => {
  const p0 = CodePointRange.fromCodePlane(0);
  assertStrictEquals(p0.minValue, 0);
  assertStrictEquals(p0.maxValue, 0xFFFF);

  const p1 = CodePointRange.fromCodePlane(1);
  assertStrictEquals(p1.minValue, 0x10000);
  assertStrictEquals(p1.maxValue, 0x1FFFF);

  const p2 = CodePointRange.fromCodePlane(2);
  assertStrictEquals(p2.minValue, 0x20000);
  assertStrictEquals(p2.maxValue, 0x2FFFF);

  const p3 = CodePointRange.fromCodePlane(3);
  assertStrictEquals(p3.minValue, 0x30000);
  assertStrictEquals(p3.maxValue, 0x3FFFF);

  const p4 = CodePointRange.fromCodePlane(4);
  assertStrictEquals(p4.minValue, 0x40000);
  assertStrictEquals(p4.maxValue, 0x4FFFF);

  const p5 = CodePointRange.fromCodePlane(5);
  assertStrictEquals(p5.minValue, 0x50000);
  assertStrictEquals(p5.maxValue, 0x5FFFF);

  const p6 = CodePointRange.fromCodePlane(6);
  assertStrictEquals(p6.minValue, 0x60000);
  assertStrictEquals(p6.maxValue, 0x6FFFF);

  const p7 = CodePointRange.fromCodePlane(7);
  assertStrictEquals(p7.minValue, 0x70000);
  assertStrictEquals(p7.maxValue, 0x7FFFF);

  const p8 = CodePointRange.fromCodePlane(8);
  assertStrictEquals(p8.minValue, 0x80000);
  assertStrictEquals(p8.maxValue, 0x8FFFF);

  const p9 = CodePointRange.fromCodePlane(9);
  assertStrictEquals(p9.minValue, 0x90000);
  assertStrictEquals(p9.maxValue, 0x9FFFF);

  const p10 = CodePointRange.fromCodePlane(10);
  assertStrictEquals(p10.minValue, 0xA0000);
  assertStrictEquals(p10.maxValue, 0xAFFFF);

  const p11 = CodePointRange.fromCodePlane(11);
  assertStrictEquals(p11.minValue, 0xB0000);
  assertStrictEquals(p11.maxValue, 0xBFFFF);

  const p12 = CodePointRange.fromCodePlane(12);
  assertStrictEquals(p12.minValue, 0xC0000);
  assertStrictEquals(p12.maxValue, 0xCFFFF);

  const p13 = CodePointRange.fromCodePlane(13);
  assertStrictEquals(p13.minValue, 0xD0000);
  assertStrictEquals(p13.maxValue, 0xDFFFF);

  const p14 = CodePointRange.fromCodePlane(14);
  assertStrictEquals(p14.minValue, 0xE0000);
  assertStrictEquals(p14.maxValue, 0xEFFFF);

  const p15 = CodePointRange.fromCodePlane(15);
  assertStrictEquals(p15.minValue, 0xF0000);
  assertStrictEquals(p15.maxValue, 0xFFFFF);

  const p16 = CodePointRange.fromCodePlane(16);
  assertStrictEquals(p16.minValue, 0x100000);
  assertStrictEquals(p16.maxValue, 0x10FFFF);

  assertThrows(
    () => {
      CodePointRange.fromCodePlane(-1 as 0);
    },
    TypeError,
    "Input must be a Unicode plane of type `number`",
  );

  assertThrows(
    () => {
      CodePointRange.fromCodePlane(17 as 0);
    },
    TypeError,
    "Input must be a Unicode plane of type `number`",
  );

  assertThrows(
    () => {
      CodePointRange.fromCodePlane("0" as unknown as 0);
    },
    TypeError,
    "Input must be a Unicode plane of type `number`",
  );
});
