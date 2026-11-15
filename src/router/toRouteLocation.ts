import type { RouteLocationRaw } from 'vue-router'
import { AppView } from '@/router/AppView'
import { FIRST_CARD_NUMBER } from '@/domain/Card'
import { CardSide } from '@/domain/CardSide'

export const toRouteLocation = (
  view: AppView,
  cardNumber: number,
  side: CardSide = CardSide.Front,
): RouteLocationRaw => {
  if (view === AppView.Print) return { name: AppView.Print }
  if (view === AppView.Overview) {
    if (side === CardSide.Back) return { name: AppView.Overview, query: { side } }
    return { name: AppView.Overview }
  }
  if (cardNumber <= FIRST_CARD_NUMBER) return { name: AppView.Preview }
  return { name: AppView.Preview, query: { card: String(cardNumber) } }
}
