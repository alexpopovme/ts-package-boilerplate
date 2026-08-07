import { describe, expect, it } from 'vitest'

import { utility } from '../src/index'

describe('utility', () => {
  it('normalizes whitespace', () => {
    expect(utility('  several\twords\nhere  ')).toBe('several words here')
  })

  it('rejects a string without non-whitespace characters', () => {
    expect(() => utility(' \t\n ')).toThrow(TypeError)
  })
})
