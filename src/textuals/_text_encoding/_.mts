export const _BOM = "\u{FEFF}";

// TextDecoderのデコード失敗はTypeErrorなので、そちらに寄せた
export function _textDecoderError(encoding: string, target: string): TypeError {
  const msg =
    `${target} must be a byte sequence that can be decoded using ${encoding}`;
  return new TypeError(msg);
}

// TextEncoderのエンコード失敗はTypeErrorなので、そちらに寄せた
export function _textEncoderError(encoding: string, target: string): TypeError {
  const msg = `${target} must be a string that can be encoded in ${encoding}`;
  return new TypeError(msg);
}
