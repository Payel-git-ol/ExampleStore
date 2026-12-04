import { computed, reactive } from 'vue'
import type { Product } from '../types/product'

export interface CartLine {
  product: Product
  qty: number
}

/** Общее состояние корзины на всё приложение (макет, без сохранения). */
const lines = reactive<CartLine[]>([])

export function useCart() {
  const totalCount = computed(() => lines.reduce((sum, line) => sum + line.qty, 0))

  const totalPrice = computed(() =>
    lines.reduce((sum, line) => sum + line.qty * line.product.price, 0),
  )

  function add(product: Product) {
    const line = lines.find((item) => item.product.id === product.id)

    if (line) {
      line.qty += 1
      return
    }

    lines.push({ product, qty: 1 })
  }

  function decrease(product: Product) {
    const index = lines.findIndex((item) => item.product.id === product.id)

    if (index === -1) return

    const line = lines[index]

    if (line.qty > 1) {
      line.qty -= 1
      return
    }

    lines.splice(index, 1)
  }

  function remove(product: Product) {
    const index = lines.findIndex((item) => item.product.id === product.id)

    if (index !== -1) lines.splice(index, 1)
  }

  function clear() {
    lines.splice(0, lines.length)
  }

  return { lines, totalCount, totalPrice, add, decrease, remove, clear }
}
