import { _CodeBlock } from "../_enum/_code_block.mts";
import { _isString } from "../../../_/_type/_string.mts";
import { _typeMismatch } from "../../../_/_type_error/_func..mts";

export function _isCodeBlock(test: unknown): test is _CodeBlock {
  return _isString(test) &&
    Object.values(_CodeBlock).includes(test as _CodeBlock);
}

function _mustBeCodeBlock(target: string): TypeError {
  return _typeMismatch(`a Unicode block name of type \`string\``, target);
}

export function _assertCodeBlock(
  test: unknown,
  label: string,
): asserts test is _CodeBlock {
  if (_isCodeBlock(test) !== true) {
    throw _mustBeCodeBlock(label);
  }
}
