export function _typeMismatch(expectedType: string, target: string): TypeError {
  const msg = `${target} must be ${expectedType}`;
  return new TypeError(msg);
}
