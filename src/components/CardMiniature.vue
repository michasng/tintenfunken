<script setup lang="ts">
import { computed, ref } from 'vue'
import CardBack from '@/components/CardBack.vue'
import CardFront from '@/components/CardFront.vue'
import { useDeck } from '@/composables/useDeck'
import { useFitScale } from '@/composables/useFitScale'
import type { Card } from '@/domain/Card'
import { CardSide } from '@/domain/CardSide'
import { resolveReferences } from '@/domain/resolveReferences'

const props = withDefaults(defineProps<{ card: Card; side?: CardSide }>(), {
  side: CardSide.Front,
})

const deck = useDeck()
const references = computed(() => resolveReferences(props.card, deck))

const container = ref<HTMLElement | null>(null)
const content = ref<HTMLElement | null>(null)
const scale = useFitScale(container, content)
</script>

<template>
  <div ref="container" class="relative aspect-[89/140] w-full" aria-hidden="true">
    <div
      ref="content"
      class="absolute top-0 left-0 origin-top-left"
      :style="{ transform: `scale(${scale})` }"
    >
      <CardBack v-if="side === CardSide.Back" :card="card" :references="references" />
      <CardFront v-else :card="card" />
    </div>
  </div>
</template>
