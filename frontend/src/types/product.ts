/** Типы, общие с бэкендом (см. backend/app/schemas.py). */

export interface Product {
  id: number
  slug: string
  title: string
  description: string
  price: number
  currency: string
  image_url: string | null
  in_stock: boolean
}
