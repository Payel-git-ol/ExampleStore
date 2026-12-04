import { reactive, computed } from 'vue'
import type { Product } from '../types'

export interface CartLine {
  id: string
  product: Product
  quantity: number
  selectedVariants: { type: string; value: string }[]
}

const state = reactive<{ items: CartLine[] }>({ items: [] })

// seed with a few items? template seeds cartItems. We'll leave empty.

export const cartItems = computed(() => state.items)
export const cartCount = computed(() => state.items.reduce((s, i) => s + i.quantity, 0))
export const cartSubtotal = computed(() =>
  state.items.reduce((s, i) => s + (i.product.salePrice ?? i.product.price) * i.quantity, 0)
)

export function addToCart(product: Product, quantity = 1) {
  const existing = state.items.find((i) => i.product.id === product.id)
  if (existing) {
    existing.quantity += quantity
    return
  }
  state.items.push({ id: `cart-${product.id}-${Date.now()}`, product, quantity, selectedVariants: [] })
}

export function removeFromCart(itemId: string) {
  const idx = state.items.findIndex((i) => i.id === itemId)
  if (idx !== -1) state.items.splice(idx, 1)
}

export function updateCartQuantity(itemId: string, quantity: number) {
  if (quantity <= 0) { removeFromCart(itemId); return }
  const item = state.items.find((i) => i.id === itemId)
  if (item) item.quantity = quantity
}

export function clearCart() {
  state.items.splice(0, state.items.length)
}
