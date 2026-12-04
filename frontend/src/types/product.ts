/** Типы каталога макета (бэкенд-контракт появится позже). */

export type CategoryId =
  | 'electronics'
  | 'clothing'
  | 'home'
  | 'appliances'
  | 'kids'
  | 'food'
  | 'sport'
  | 'beauty'

export interface Category {
  id: CategoryId
  title: string
  emoji: string
  /** Базовый цвет для бейджей и подложек карточек */
  color: string
}

export interface Product {
  id: number
  title: string
  category: CategoryId
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  emoji: string
  /** «Завтра», «5 декабря» — строка доставки в карточке */
  delivery: string
}

export type SortKey = 'popular' | 'cheap' | 'expensive' | 'rating' | 'discount'
