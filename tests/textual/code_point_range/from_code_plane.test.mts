import { assertStrictEquals, assertThrows } from "@std/assert";
import { Textuals } from "../../../src/mod.mts";

const { CodePointRange } = Textuals;

Deno.test("Textuals.CodePointRange.fromCodePlane()", () => {
  const p0 = CodePointRange.fromCodePlane(0);
  assertStrictEquals(p0[0], 0);
  assertStrictEquals(p0[1], 0xFFFF);

  const p1 = CodePointRange.fromCodePlane(1);
  assertStrictEquals(p1[0], 0x10000);
  assertStrictEquals(p1[1], 0x1FFFF);

  const p2 = CodePointRange.fromCodePlane(2);
  assertStrictEquals(p2[0], 0x20000);
  assertStrictEquals(p2[1], 0x2FFFF);

  const p3 = CodePointRange.fromCodePlane(3);
  assertStrictEquals(p3[0], 0x30000);
  assertStrictEquals(p3[1], 0x3FFFF);

  const p4 = CodePointRange.fromCodePlane(4);
  assertStrictEquals(p4[0], 0x40000);
  assertStrictEquals(p4[1], 0x4FFFF);

  const p5 = CodePointRange.fromCodePlane(5);
  assertStrictEquals(p5[0], 0x50000);
  assertStrictEquals(p5[1], 0x5FFFF);

  const p6 = CodePointRange.fromCodePlane(6);
  assertStrictEquals(p6[0], 0x60000);
  assertStrictEquals(p6[1], 0x6FFFF);

  const p7 = CodePointRange.fromCodePlane(7);
  assertStrictEquals(p7[0], 0x70000);
  assertStrictEquals(p7[1], 0x7FFFF);

  const p8 = CodePointRange.fromCodePlane(8);
  assertStrictEquals(p8[0], 0x80000);
  assertStrictEquals(p8[1], 0x8FFFF);

  const p9 = CodePointRange.fromCodePlane(9);
  assertStrictEquals(p9[0], 0x90000);
  assertStrictEquals(p9[1], 0x9FFFF);

  const p10 = CodePointRange.fromCodePlane(10);
  assertStrictEquals(p10[0], 0xA0000);
  assertStrictEquals(p10[1], 0xAFFFF);

  const p11 = CodePointRange.fromCodePlane(11);
  assertStrictEquals(p11[0], 0xB0000);
  assertStrictEquals(p11[1], 0xBFFFF);

  const p12 = CodePointRange.fromCodePlane(12);
  assertStrictEquals(p12[0], 0xC0000);
  assertStrictEquals(p12[1], 0xCFFFF);

  const p13 = CodePointRange.fromCodePlane(13);
  assertStrictEquals(p13[0], 0xD0000);
  assertStrictEquals(p13[1], 0xDFFFF);

  const p14 = CodePointRange.fromCodePlane(14);
  assertStrictEquals(p14[0], 0xE0000);
  assertStrictEquals(p14[1], 0xEFFFF);

  const p15 = CodePointRange.fromCodePlane(15);
  assertStrictEquals(p15[0], 0xF0000);
  assertStrictEquals(p15[1], 0xFFFFF);

  const p16 = CodePointRange.fromCodePlane(16);
  assertStrictEquals(p16[0], 0x100000);
  assertStrictEquals(p16[1], 0x10FFFF);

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
