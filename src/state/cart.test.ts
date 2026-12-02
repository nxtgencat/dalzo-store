import { beforeEach, describe, expect, it } from 'vitest'
import { cartCount, useCart } from './cart'

const reset = () => useCart.setState({ lines: [], lastRemoved: null })

beforeEach(reset)

describe('cart store', () => {
  it('adds a new line', () => {
    useCart.getState().add('tomatoes', 'tomatoes-v1')
    expect(useCart.getState().lines).toEqual([
      { productId: 'tomatoes', variantId: 'tomatoes-v1', qty: 1 },
    ])
  })

  it('increments an existing line instead of duplicating', () => {
    useCart.getState().add('tomatoes', 'tomatoes-v1')
    useCart.getState().add('tomatoes', 'tomatoes-v1', 2)
    expect(useCart.getState().lines).toHaveLength(1)
    expect(useCart.getState().lines[0].qty).toBe(3)
  })

  it('caps quantity at the brand maximum', () => {
    useCart.getState().add('tomatoes', 'tomatoes-v1', 99)
    expect(useCart.getState().lines[0].qty).toBe(20)
  })

  it('removes a line when quantity reaches zero', () => {
    useCart.getState().add('tomatoes', 'tomatoes-v1')
    useCart.getState().setQty('tomatoes-v1', 0)
    expect(useCart.getState().lines).toHaveLength(0)
  })

  it('undo restores a removed line at its old position', () => {
    useCart.getState().add('a', 'a-v1')
    useCart.getState().add('b', 'b-v1')
    useCart.getState().add('c', 'c-v1')
    useCart.getState().remove('b-v1')
    expect(useCart.getState().lines.map((l) => l.variantId)).toEqual(['a-v1', 'c-v1'])
    useCart.getState().undoRemove()
    expect(useCart.getState().lines.map((l) => l.variantId)).toEqual(['a-v1', 'b-v1', 'c-v1'])
  })

  it('counts total units, not lines', () => {
    useCart.getState().add('a', 'a-v1', 2)
    useCart.getState().add('b', 'b-v1', 3)
    expect(cartCount(useCart.getState().lines)).toBe(5)
  })

  it('clears everything', () => {
    useCart.getState().add('a', 'a-v1')
    useCart.getState().clear()
    expect(useCart.getState().lines).toHaveLength(0)
  })
})
