import { describe, it, expect } from 'vitest'
import { celsiusAFahrenheit } from '../src/fahrenheit'

describe('celsiusAFahrenheit', () => {
  it('should return the correct fahrenheit value', () => {
    const result = celsiusAFahrenheit(0)
    expect(result).toBe(32)
  })
})

describe('celsiusAFahrenheit', () => {
  it('should return the correct fahrenheit value', () => {
    const result = celsiusAFahrenheit(100)
    expect(result).toBe(212)
  })
})