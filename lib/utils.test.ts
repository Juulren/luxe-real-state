import { cn } from './utils'

describe('cn utility', () => {
  it('merges tailwind classes correctly', () => {
    expect(cn('p-4', 'bg-red-500')).toBe('p-4 bg-red-500')
    expect(cn('p-4 p-8')).toBe('p-8')
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
  })

  it('handles conditional classes', () => {
    expect(cn('p-4', true && 'bg-red-500', false && 'text-blue-500')).toBe('p-4 bg-red-500')
  })

  it('handles undefined/null/boolean', () => {
    expect(cn('p-4', undefined, null, true, false)).toBe('p-4')
  })
})
