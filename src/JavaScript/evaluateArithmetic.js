// Evaluate numbers and arithmetic operators with standard precedence.
export function evaluateArithmetic(value) {
  if (typeof value === 'number') return value
  const input = String(value)
  let position = 0

  function skipWhitespace() {
    while (/\s/.test(input[position] || '') && position < input.length) position++
  }

  function take(characters) {
    skipWhitespace()
    const character = input[position]
    if (character && characters.includes(character)) {
      position++
      return character
    }
    return null
  }

  function number() {
    skipWhitespace()
    const match = input.slice(position).match(/^(?:Infinity|NaN|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)/)
    if (!match) throw new Error('Invalid arithmetic expression')
    position += match[0].length
    return Number(match[0])
  }

  function unary() {
    const sign = take('+-')
    if (sign) return (sign === '-' ? -1 : 1) * unary()
    return number()
  }

  function product() {
    let result = unary()
    let operator
    while ((operator = take('*/%'))) {
      const right = unary()
      if (operator === '*') result *= right
      else if (operator === '/') result /= right
      else result %= right
    }
    return result
  }

  let result = product()
  let operator
  while ((operator = take('+-'))) {
    const right = product()
    result = operator === '+' ? result + right : result - right
  }
  skipWhitespace()
  if (position !== input.length) throw new Error('Invalid arithmetic expression')
  return result
}
