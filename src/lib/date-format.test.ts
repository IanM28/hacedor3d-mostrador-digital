import { describe, expect, it } from 'vitest'
import { formatBusinessDate } from './date-format'

describe('formatBusinessDate', () => {
  it('usa mayúscula inicial sin capitalizar las preposiciones', () => {
    expect(
      formatBusinessDate('2026-12-20', {
        month: 'long',
        year: 'numeric',
      }),
    ).toBe('Diciembre de 2026')

    expect(
      formatBusinessDate('2026-12-20', {
        dateStyle: 'full',
      }),
    ).toBe('Domingo, 20 de diciembre de 2026')
  })
})
