import { assertStrictEquals, assertThrows } from "@std/assert";
import { Textuals } from "../../../src/mod.mts";

const { CodePointRange } = Textuals;

Deno.test("Textuals.CodePointRange.fromCodeBlock()", () => {
  const p0 = CodePointRange.fromCodeBlock("Basic Latin");
  assertStrictEquals(p0.minValue, 0);
  assertStrictEquals(p0.maxValue, 0x7F);

  assertThrows(
    () => {
      CodePointRange.fromCodeBlock(
        "------------------------" as unknown as "Basic Latin",
      );
    },
    TypeError,
    "Input must be a Unicode block name of type `string`",
  );

  assertThrows(
    () => {
      CodePointRange.fromCodeBlock("" as unknown as "Basic Latin");
    },
    TypeError,
    "Input must be a Unicode block name of type `string`",
  );

  assertThrows(
    () => {
      CodePointRange.fromCodeBlock(12 as unknown as "Basic Latin");
    },
    TypeError,
    "Input must be a Unicode block name of type `string`",
  );
});
