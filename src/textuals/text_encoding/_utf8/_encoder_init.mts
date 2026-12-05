import { _EncodeFunc, _EncoderInit } from "../_encoder_init.mts";
import { _regulateForEncoder } from "../_common.mts";
import { _textEncoderFailed } from "../../_text_encoding/_encoding_error.mts";
import { _UTF_8_NAME } from "../../_utf_8/_const.mts";
import { EncoderOptions } from "../encoder_options.mts";
import { Fallback } from "../fallback.mts";

function _createEncode(fatal?: boolean): _EncodeFunc {
  const encoder = new TextEncoder();

  return (input: string, allowPending?: boolean) => {
    const {
      textToEncode,
      pendingText,
    } = _regulateForEncoder(input, allowPending);

    if (fatal === true) {
      if (textToEncode.isWellFormed() !== true) {
        throw _textEncoderFailed(_UTF_8_NAME, "Input");
      }
    }

    const encodedBytes = encoder.encode(textToEncode);

    return {
      encodedBytes,
      pendingText,
    };
  };
}

export function _createEncoderInit(options?: EncoderOptions): _EncoderInit {
  return {
    name: _UTF_8_NAME.toLowerCase(),
    fallback: (options?.fatal === true)
      ? Fallback.EXCEPTION
      : Fallback.REPLACEMENT,
    encode: _createEncode(options?.fatal),
  };
}
