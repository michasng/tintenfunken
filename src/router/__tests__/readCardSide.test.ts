import { describe, expect, it } from 'vitest'
import { CardSide } from '@/domain/CardSide'
import { readCardSide } from '@/router/readCardSide'

describe('readCardSide', () => {
  describe('given no side in the query', () => {
    it('returns the front', () => {
      expect(readCardSide(undefined)).toBe(CardSide.Front)
    })
  })

  describe('given the back', () => {
    it('returns the back', () => {
      expect(readCardSide('back')).toBe(CardSide.Back)
    })
  })

  describe('given an unknown value', () => {
    it('returns the front', () => {
      expect(readCardSide('sideways')).toBe(CardSide.Front)
    })
  })

  describe('given repeated side parameters', () => {
    it('uses the first one', () => {
      expect(readCardSide(['back', 'front'])).toBe(CardSide.Back)
      expect(readCardSide(['front', 'back'])).toBe(CardSide.Front)
    })
  })
})
