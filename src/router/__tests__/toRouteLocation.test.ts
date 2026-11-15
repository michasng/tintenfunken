import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { CardSide } from '@/domain/CardSide'
import { AppView } from '@/router/AppView'
import { toRouteLocation } from '@/router/toRouteLocation'

const resolveUrl = (view: AppView, cardNumber: number, side?: CardSide) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: AppView.Preview, component: {} },
      { path: '/print', name: AppView.Print, component: {} },
      { path: '/overview', name: AppView.Overview, component: {} },
    ],
  })
  return router.resolve(toRouteLocation(view, cardNumber, side)).fullPath
}

describe('toRouteLocation', () => {
  describe('given the preview of the first card', () => {
    it('omits the card parameter', () => {
      expect(resolveUrl(AppView.Preview, 1)).toBe('/')
    })
  })

  describe('given the preview of a later card', () => {
    it('includes the card parameter', () => {
      expect(resolveUrl(AppView.Preview, 12)).toBe('/?card=12')
    })
  })

  describe('given the print view', () => {
    it('points to the print path without a card', () => {
      expect(resolveUrl(AppView.Print, 12)).toBe('/print')
    })
  })

  describe('given the overview', () => {
    it('points to the overview path without a card', () => {
      expect(resolveUrl(AppView.Overview, 12)).toBe('/overview')
    })
  })

  describe('given the overview showing the backs', () => {
    it('includes the side parameter', () => {
      expect(resolveUrl(AppView.Overview, 1, CardSide.Back)).toBe('/overview?side=back')
    })
  })

  describe('given the overview showing the fronts', () => {
    it('omits the side parameter', () => {
      expect(resolveUrl(AppView.Overview, 1, CardSide.Front)).toBe('/overview')
    })
  })

  describe('given the back side for a view other than the overview', () => {
    it('ignores it', () => {
      expect(resolveUrl(AppView.Preview, 12, CardSide.Back)).toBe('/?card=12')
      expect(resolveUrl(AppView.Print, 1, CardSide.Back)).toBe('/print')
    })
  })
})
