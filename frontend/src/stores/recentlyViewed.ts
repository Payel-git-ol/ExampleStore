import { reactive } from 'vue'
import type { Product } from '../types'

const state = reactive<{ items: Product[] }>({ items: [] })
export const recentlyViewedItems = state.items

export function addRecentlyViewed(product: Product) {
  const filtered = state.items.filter((p) => p.id !== product.id)
  state.items = [product, ...filtered].slice(0, 8)
}
