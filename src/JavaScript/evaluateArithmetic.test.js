import { describe, expect, it } from 'vitest'
import { evaluateArithmetic } from './evaluateArithmetic.js'

describe('evaluateArithmetic', () => {
  it.each([
    ['2 + 3 * 4', 14],
    ['12 / 3 - 1', 3],
    ['7 % 4', 3],
    ['-2 * 3', -6],
    ['1.5 + .5', 2],
    ['2 - -3', 5],
    ['1e+21 / 10', 1e20]
  ])('evaluates %s', (expression, expected) => {
    expect(evaluateArithmetic(expression)).toBe(expected)
  })

  it.each(['2 +', 'alert(1)', '1; 2', '2 ** 3', '1.2.3'])('rejects %s', expression => {
    expect(() => evaluateArithmetic(expression)).toThrow()
  })
})
