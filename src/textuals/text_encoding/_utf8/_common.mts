import type { TypeAlias } from "../../../_internal/type_alias/mod.mts";
import { _Error } from "../../../_common/mod.mts";
import { _utf8Decode, _utf8Encode } from "../../_utf_8/_func.mts";
import { DecoderOptions } from "../decoder_options.mts";
import { EncoderOptions } from "../encoder_options.mts";

export function _staticDecode(
  bytes: TypeAlias.Bytes,
  options?: DecoderOptions,
): string {
  const resolvedOptions = DecoderOptions.resolve(options);
  const fallback = resolvedOptions.fatal ? "exception" : undefined;
  return _utf8Decode(bytes, {
    fallback,
    noRemoveBom: resolvedOptions.ignoreBom,
  });
}

export function _staticEncode(
  text: string,
  options?: EncoderOptions,
): TypeAlias.Bytes {
  return _utf8Encode(text, { allowMalformed: options?.fatal !== true });
}
