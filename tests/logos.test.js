import { describe, it, expect } from 'vitest'
import { logoSize } from '../src/lib/logos.js'

describe('logo sizing', () => {
  it('gives every logo the same area, so wide and square marks weigh the same', () => {
    expect(logoSize(2)).toEqual({ width: 89, height: 45 })
    expect(logoSize(4)).toEqual({ width: 126, height: 32 })
  })

  it('keeps tall logos within the row height', () => {
    expect(logoSize(0.5)).toEqual({ width: 30, height: 60 })
    expect(logoSize(1)).toEqual({ width: 60, height: 60 })
  })

  it('keeps very wide logos within the tile width', () => {
    expect(logoSize(20)).toEqual({ width: 200, height: 10 })
  })
})
