import type { TypeAlias } from "../../../../_internal/type_alias/mod.mts";
import { _assertNonSharedUint8Array } from "../../../../_/_type/_non_shared_uint8_array.mts";
import { _assertString } from "../../../../_/_type/_string.mts";
import { _staticDecode, _staticEncode } from "./_common.mts";
import { DecoderOptions } from "../../decoder_options.mts";
import { EncoderOptions } from "../../encoder_options.mts";

export { Utf16BeDecoder as Decoder } from "./decoder.mts";
export { Utf16BeEncoder as Encoder } from "./encoder.mts";
export { Utf16BeDecoderStream as DecoderStream } from "./decoder_stream.mts";
export { Utf16BeEncoderStream as EncoderStream } from "./encoder_stream.mts";

export function decode(
  bytes: TypeAlias.Bytes,
  options?: DecoderOptions,
): string {
  _assertNonSharedUint8Array(bytes, "Input");

  return _staticDecode(bytes, options);
}

export function encode(
  text: string,
  options?: EncoderOptions,
): TypeAlias.Bytes {
  _assertString(text, "Input");

  return _staticEncode(text, options);
}
