import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ToggleButton from '@/components/primitives/ToggleButton.vue'

const mountToggle = (pressed: boolean) =>
  mount(ToggleButton, { props: { modelValue: pressed }, slots: { default: 'Umdrehen' } })

describe('ToggleButton', () => {
  describe('given it is not pressed', () => {
    it('exposes the unpressed state', () => {
      const toggle = mountToggle(false)

      expect(toggle.get('button').attributes('aria-pressed')).toBe('false')
    })

    it('requests to become pressed when clicked', async () => {
      const toggle = mountToggle(false)

      await toggle.get('button').trigger('click')

      expect(toggle.emitted('update:modelValue')).toEqual([[true]])
    })
  })

  describe('given it is pressed', () => {
    it('exposes the pressed state', () => {
      const toggle = mountToggle(true)

      expect(toggle.get('button').attributes('aria-pressed')).toBe('true')
    })

    it('requests to become unpressed when clicked', async () => {
      const toggle = mountToggle(true)

      await toggle.get('button').trigger('click')

      expect(toggle.emitted('update:modelValue')).toEqual([[false]])
    })
  })
})
