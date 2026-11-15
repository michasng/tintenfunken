import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'
import { useOverviewSide } from '@/composables/useOverviewSide'
import { CardSide } from '@/domain/CardSide'
import { AppView } from '@/router/AppView'

const nextNavigation = (router: Router) =>
  new Promise<void>((resolve) => {
    const removeHook = router.afterEach(() => {
      removeHook()
      resolve()
    })
  })

const setUp = async (initialUrl: string) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/overview', name: AppView.Overview, component: {} }],
  })
  await router.push(initialUrl)
  const overviewSide = await new Promise<ReturnType<typeof useOverviewSide>>((resolve) => {
    const host = defineComponent({
      setup: () => {
        resolve(useOverviewSide())
        return () => null
      },
    })
    mount(host, { global: { plugins: [router] } })
  })
  return { router, overviewSide }
}

describe('useOverviewSide', () => {
  describe('given the overview without a side in the URL', () => {
    it('shows the fronts', async () => {
      const { overviewSide } = await setUp('/overview')

      expect(overviewSide.side.value).toBe(CardSide.Front)
      expect(overviewSide.backsShown.value).toBe(false)
    })
  })

  describe('given the overview with the back in the URL', () => {
    it('shows the backs', async () => {
      const { overviewSide } = await setUp('/overview?side=back')

      expect(overviewSide.side.value).toBe(CardSide.Back)
      expect(overviewSide.backsShown.value).toBe(true)
    })
  })

  describe('when the backs are requested', () => {
    it('puts the side into the URL', async () => {
      const { router, overviewSide } = await setUp('/overview')
      const navigated = nextNavigation(router)

      overviewSide.backsShown.value = true
      await navigated

      expect(router.currentRoute.value.fullPath).toBe('/overview?side=back')
      expect(overviewSide.side.value).toBe(CardSide.Back)
    })

    it('lets the browser back button return to the fronts', async () => {
      const { router, overviewSide } = await setUp('/overview')
      const flipped = nextNavigation(router)
      overviewSide.backsShown.value = true
      await flipped
      const wentBack = nextNavigation(router)

      router.back()
      await wentBack

      expect(router.currentRoute.value.fullPath).toBe('/overview')
    })
  })
})
