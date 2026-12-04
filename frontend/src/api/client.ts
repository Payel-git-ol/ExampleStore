import type { Product } from '../types/product'

/** В dev пусто — запросы идут на /api через прокси Vite. */
const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`)

  if (!response.ok) {
    throw new Error(`Запрос ${path} вернул ${response.status}`)
  }

  return (await response.json()) as T
}

export function fetchProducts(): Promise<Product[]> {
  return request<Product[]>('/api/products')
}
