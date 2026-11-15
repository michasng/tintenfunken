<script setup lang="ts">
const pressed = defineModel<boolean>({ default: false })
</script>

<template>
  <button
    type="button"
    :aria-pressed="pressed"
    class="cursor-pointer rounded-[4px] border px-[18px] py-[6px] text-[0.7rem] font-semibold tracking-[0.08em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    :class="
      pressed
        ? 'border-brand bg-brand text-white hover:bg-brand-hover'
        : 'border-control-border bg-control text-text hover:border-brand'
    "
    @click="pressed = !pressed"
  >
    <slot />
  </button>
</template>
