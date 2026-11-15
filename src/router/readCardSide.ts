import type { LocationQueryValue } from 'vue-router'
import { CardSide } from '@/domain/CardSide'

export const readCardSide = (
  queryValue: LocationQueryValue | LocationQueryValue[] | undefined,
): CardSide => {
  const rawValue = Array.isArray(queryValue) ? queryValue[0] : queryValue
  return rawValue === CardSide.Back ? CardSide.Back : CardSide.Front
}
