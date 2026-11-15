import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { FIRST_CARD_NUMBER } from '@/domain/Card'
import { CardSide } from '@/domain/CardSide'
import { AppView } from '@/router/AppView'
import { readCardSide } from '@/router/readCardSide'
import { toRouteLocation } from '@/router/toRouteLocation'

export const useOverviewSide = () => {
  const route = useRoute()
  const router = useRouter()

  const side = computed(() => readCardSide(route.query.side))

  const backsShown = computed({
    get: () => side.value === CardSide.Back,
    set: (shown) => {
      const targetSide = shown ? CardSide.Back : CardSide.Front
      router.push(toRouteLocation(AppView.Overview, FIRST_CARD_NUMBER, targetSide))
    },
  })

  return { side, backsShown }
}
