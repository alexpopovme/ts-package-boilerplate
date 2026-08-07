export const utility = (value: string): string => {
  const normalized = value.trim().replace(/\s+/gu, ' ')

  if (normalized.length === 0) {
    throw new TypeError('Value must contain at least one non-whitespace character')
  }

  return normalized
}
