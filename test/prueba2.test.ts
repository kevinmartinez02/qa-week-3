import { describe, it, expect } from 'vitest'
import { esBisiesto } from '../src/bisiesto'

describe('esBisiesto', () => {
  it('retorna true si el año es bisiesto', () => {
    const result = esBisiesto(2000)
    expect(result).toBe(true)
  })

})

describe('esBisiesto', () => {
  it('retorna true si el año es bisiesto', () => {
    const result = esBisiesto(-2000)
    expect(result).toBe(true)
  })
})
