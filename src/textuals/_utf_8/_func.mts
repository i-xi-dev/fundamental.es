import { _assertString } from "../../_/_type/_string.mts";
import { _assertUint8Array } from "../../_/_type/_uint8_array.mts";
import { _assertWellFormedString } from "../_/_type_ext/_well_formed_string.mts";
import { _BOM } from "../_text_encoding/_.mts";
import { _DecoderOptions } from "../_text_encoding/_decoder_options.mts";
import { _EncoderOptions } from "../_text_encoding/_encoder_options.mts";
import { _Fallback } from "../_text_encoding/_fallback.mts";
import { _UTF_8_NAME } from "./_const.mts";

const _decoders: Record<number, TextDecoder> = {};

function _getDecoder(options?: _DecoderOptions): TextDecoder {
  const fatal = options?.fallback !== _Fallback.REPLACEMENT;
  const ignoreBOM = options?.noRemoveBom === true;

  const key = (fatal ? 0b10 : 0b00) | (ignoreBOM ? 0b1 : 0b0);
  _decoders[key] = _decoders[key] ?? new TextDecoder(_UTF_8_NAME, {
    fatal,
    ignoreBOM,
  });
  return _decoders[key];
}

export function _utf8Decode(
  bytes: Uint8Array<ArrayBufferLike>,
  options?: _DecoderOptions,
): string {
  _assertUint8Array(bytes, "Input");

  return _getDecoder(options).decode(bytes);
}

let _encoder: TextEncoder | null = null;

function _getEncoder(): TextEncoder {
  _encoder = _encoder ?? new TextEncoder();
  return _encoder;
}

export function _utf8Encode(
  text: string,
  options?: _EncoderOptions,
): Uint8Array<ArrayBuffer> {
  if (options?.allowMalformed !== true) {
    _assertWellFormedString(text, "Input");
  } else {
    _assertString(text, "Input");
  }

  return _getEncoder().encode(text);
}
