import { describe, expect, it } from 'vitest'
import { cn } from '#/lib/utils'

describe('cn', () => {
  it('joins multiple class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('ignores falsy values', () => {
    expect(cn('a', false, null, undefined, 0, 'b')).toBe('a b')
  })

  it('resolves conditional object syntax', () => {
    expect(cn({ a: true, b: false })).toBe('a')
  })

  it('flattens nested arrays of class names', () => {
    expect(cn(['a', ['b', 'c']])).toBe('a b c')
  })

  it('merges conflicting tailwind classes so the last wins', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
    expect(cn('px-2 p-3')).toBe('p-3')
  })

  it('keeps non-conflicting tailwind classes', () => {
    expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500')
  })

  it('returns an empty string with no arguments', () => {
    expect(cn()).toBe('')
  })

  it('trims and collapses whitespace', () => {
    expect(cn('  block  ')).toBe('block')
  })
})
