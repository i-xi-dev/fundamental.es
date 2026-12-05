import { assertStrictEquals, assertThrows } from "@std/assert";
import { Buffers } from "../../../src/mod.mts";

Deno.test("Buffers.ByteSequence.prototype.fillRandom()", () => {
  const b = Buffers.ByteSequence.create(64);
  b.loadFromUint8Iterable([1, 2, 3, 4]);
  b.fillRandom(2);
  const bytes = new Uint8Array(b.toArrayBufferWithDetach());
  assertStrictEquals(bytes.byteLength, 6);
  assertStrictEquals(bytes[0], 1);
  assertStrictEquals(bytes[1], 2);
  assertStrictEquals(bytes[2], 3);
  assertStrictEquals(bytes[3], 4);
  assertStrictEquals((bytes[4] >= 0) && (bytes[4] <= 0xFF), true);
  assertStrictEquals((bytes[5] >= 0) && (bytes[5] <= 0xFF), true);

  const b2 = Buffers.ByteSequence.create(64);
  b2.loadFromUint8Iterable([1, 2, 3, 4]);
  b2.fillRandom(0);
  const bytes2 = new Uint8Array(b2.toArrayBufferWithDetach());
  assertStrictEquals(bytes2.byteLength, 4);
  assertStrictEquals(bytes2[0], 1);
  assertStrictEquals(bytes2[1], 2);
  assertStrictEquals(bytes2[2], 3);
  assertStrictEquals(bytes2[3], 4);

  const b3 = Buffers.ByteSequence.create(64);
  b3.loadFromUint8Iterable([1, 2, 3, 4]);
  b3.fillRandom(2, { insertAt: 1 });
  const bytes3 = new Uint8Array(b3.toArrayBufferWithDetach());
  assertStrictEquals(bytes3.byteLength, 4);
  assertStrictEquals(bytes3[0], 1);
  assertStrictEquals((bytes3[1] >= 0) && (bytes3[1] <= 0xFF), true);
  assertStrictEquals((bytes3[2] >= 0) && (bytes3[2] <= 0xFF), true);
  assertStrictEquals(bytes3[3], 4);
});

Deno.test("Buffers.ByteSequence.prototype.fillRandom() - error", () => {
  const b3 = Buffers.ByteSequence.create(4);
  assertThrows(
    () => {
      b3.fillRandom("1" as unknown as number);
    },
    TypeError,
    "Input must be a safe-integer of type `number`",
  );

  assertThrows(
    () => {
      b3.fillRandom(-1);
    },
    RangeError,
    "Input must be a `number` within the range of non-negative safe-integer",
  );

  const b4 = Buffers.ByteSequence.create(4);
  assertThrows(
    () => {
      b4.fillRandom(1, { insertAt: "0" as unknown as number });
    },
    TypeError,
    "Insertion position must be a safe-integer of type `number`",
  );
  assertThrows(
    () => {
      b4.fillRandom(1, { insertAt: -1 });
    },
    RangeError,
    "Insertion position must be 0 or greater",
  );
  assertThrows(
    () => {
      b4.fillRandom(1, { insertAt: 4 });
    },
    RangeError,
    "Insertion position must be 0 or less",
  );
});
