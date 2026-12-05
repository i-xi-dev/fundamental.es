import { assertStrictEquals, assertThrows } from "@std/assert";
import { Buffers } from "../../../src/mod.mts";

Deno.test("Buffers.ByteSequence.prototype.loadFromUint8Iterable()", () => {
  const b = Buffers.ByteSequence.create(4);
  b.loadFromUint8Iterable([255, 254, 253]);
  const bytes = new Uint8Array(b.toArrayBufferWithDetach());
  assertStrictEquals(bytes.byteLength, 3);
  assertStrictEquals(bytes[0], 255);
  assertStrictEquals(bytes[1], 254);
  assertStrictEquals(bytes[2], 253);

  const b2 = Buffers.ByteSequence.create(4);
  b2.loadFromUint8Iterable(Uint8Array.of(255, 254, 253));
  const bytes2 = new Uint8Array(b2.toArrayBufferWithDetach());
  assertStrictEquals(bytes2.byteLength, 3);
  assertStrictEquals(bytes2[0], 255);
  assertStrictEquals(bytes2[1], 254);
  assertStrictEquals(bytes2[2], 253);
});

Deno.test("Buffers.ByteSequence.prototype.loadFromUint8Iterable() - error", () => {
  const b = Buffers.ByteSequence.create(4);
  assertThrows(
    () => {
      b.loadFromUint8Iterable(["255", "254", "253"] as unknown as number[]);
    },
    TypeError,
    "Input must be a safe-integer of type `number`", //XXX 主語を変えたい
  );

  const b2 = Buffers.ByteSequence.create(4);
  assertThrows(
    () => {
      b2.loadFromUint8Iterable("255" as unknown as number[]);
    },
    TypeError,
    "Input must be a safe-integer of type `number`", //XXX 主語を変えたい
  );

  const b3 = Buffers.ByteSequence.create(4);
  assertThrows(
    () => {
      b3.loadFromUint8Iterable(255 as unknown as number[]);
    },
    TypeError,
    "Input must be an `Iterable`",
  );
});

Deno.test("Buffers.ByteSequence.prototype.loadFromUint8Iterable() - insertAt", () => {
  const b = Buffers.ByteSequence.create(8);
  b.loadFromUint8Iterable([255, 254, 253]);
  b.loadFromUint8Iterable([255, 254, 253], { insertAt: 1 });
  const bytes = new Uint8Array(b.toArrayBufferWithDetach());
  assertStrictEquals(bytes.byteLength, 4);
  assertStrictEquals(bytes[0], 255);
  assertStrictEquals(bytes[1], 255);
  assertStrictEquals(bytes[2], 254);
  assertStrictEquals(bytes[3], 253);

  const b2 = Buffers.ByteSequence.create(8);
  b2.loadFromUint8Iterable(Uint8Array.of(255, 254, 253));
  assertThrows(
    () => {
      b2.loadFromUint8Iterable(Uint8Array.of(255, 254, 253), { insertAt: 10 });
    },
    RangeError,
    "Insertion position must be 3 or less",
  );
});
