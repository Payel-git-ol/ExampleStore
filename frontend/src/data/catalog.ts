import type { Category, CategoryId, Product, SortKey } from '../types/product'

export const categories: Category[] = [
  { id: 'electronics', title: 'Электроника', emoji: '🎧', color: '#4169E1' },
  { id: 'clothing', title: 'Одежда', emoji: '👕', color: '#B93C93' },
  { id: 'home', title: 'Дом и сад', emoji: '🪴', color: '#2E8B76' },
  { id: 'appliances', title: 'Бытовая техника', emoji: '🍳', color: '#3D63C9' },
  { id: 'kids', title: 'Детские товары', emoji: '🧸', color: '#D9871F' },
  { id: 'food', title: 'Продукты питания', emoji: '🥐', color: '#8A6A3D' },
  { id: 'sport', title: 'Спорт и отдых', emoji: '🏸', color: '#2C8ED6' },
  { id: 'beauty', title: 'Красота и здоровье', emoji: '🧴', color: '#D2477B' },
]

const categoryMap = new Map(categories.map((category) => [category.id, category]))

export function categoryById(id: CategoryId): Category {
  return categoryMap.get(id) ?? categories[0]
}

export function productsInCategory(id: CategoryId): Product[] {
  return products.filter((product) => product.category === id)
}

/** Демо-каталог. Заменяется данными бэкенда, когда появятся товары клиента. */
export const products: Product[] = [
  { id: 1, title: 'Беспроводные наушники SoundCore A3', category: 'electronics', price: 4290, oldPrice: 5990, rating: 4.8, reviews: 1243, emoji: '🎧', delivery: 'завтра' },
  { id: 2, title: 'Смарт-часы FitPro 5, чёрные', category: 'electronics', price: 7990, oldPrice: 10990, rating: 4.6, reviews: 862, emoji: '⌚', delivery: 'завтра' },
  { id: 3, title: 'Bluetooth-колонка Boom Mini', category: 'electronics', price: 2590, rating: 4.5, reviews: 431, emoji: '🔊', delivery: 'послезавтра' },
  { id: 4, title: 'Пауэрбанк 20000 мА·ч, 22.5 Вт', category: 'electronics', price: 3190, oldPrice: 3990, rating: 4.7, reviews: 2109, emoji: '🔋', delivery: 'завтра' },
  { id: 5, title: 'Оверсайз-худи из плотного хлопка', category: 'clothing', price: 2890, oldPrice: 3990, rating: 4.4, reviews: 318, emoji: '🧥', delivery: 'завтра' },
  { id: 6, title: 'Футболка базовая, белая', category: 'clothing', price: 990, rating: 4.3, reviews: 921, emoji: '👕', delivery: 'завтра' },
  { id: 7, title: 'Кроссовки беговые Lite Run', category: 'sport', price: 5490, oldPrice: 7990, rating: 4.7, reviews: 640, emoji: '👟', delivery: 'завтра' },
  { id: 8, title: 'Увлажнитель воздуха Home 3 л', category: 'appliances', price: 3490, rating: 4.6, reviews: 288, emoji: '💧', delivery: 'послезавтра' },
  { id: 9, title: 'Кофемашина капсульная Brew X', category: 'appliances', price: 12990, oldPrice: 15990, rating: 4.5, reviews: 174, emoji: '☕', delivery: 'завтра' },
  { id: 10, title: 'Блендер настольный 600 Вт', category: 'appliances', price: 4590, rating: 4.4, reviews: 512, emoji: '🥤', delivery: 'завтра' },
  { id: 11, title: 'Горшок керамический 12 см', category: 'home', price: 690, rating: 4.8, reviews: 96, emoji: '🪴', delivery: 'послезавтра' },
  { id: 12, title: 'Плед вязаный 150×200 см', category: 'home', price: 2190, oldPrice: 2790, rating: 4.7, reviews: 342, emoji: '🛋️', delivery: 'завтра' },
  { id: 13, title: 'Настольная лампа LED, тёплый свет', category: 'home', price: 1890, rating: 4.5, reviews: 205, emoji: '💡', delivery: 'завтра' },
  { id: 14, title: 'Мягкая игрушка «Лис», 30 см', category: 'kids', price: 1290, rating: 4.9, reviews: 1087, emoji: '🦊', delivery: 'завтра' },
  { id: 15, title: 'Конструктор 480 деталей', category: 'kids', price: 2790, oldPrice: 3490, rating: 4.8, reviews: 764, emoji: '🧱', delivery: 'послезавтра' },
  { id: 16, title: 'Кофе в зёрнах, 1 кг, средняя обжарка', category: 'food', price: 1890, rating: 4.7, reviews: 430, emoji: '🫘', delivery: 'завтра' },
  { id: 17, title: 'Чай зелёный, 100 пакетиков', category: 'food', price: 640, rating: 4.6, reviews: 812, emoji: '🍵', delivery: 'завтра' },
  { id: 18, title: 'Шейкер для протеина, 700 мл', category: 'sport', price: 890, rating: 4.4, reviews: 267, emoji: '🥛', delivery: 'завтра' },
  { id: 19, title: 'Коврик для йоги 6 мм', category: 'sport', price: 1990, oldPrice: 2590, rating: 4.7, reviews: 529, emoji: '🧘', delivery: 'завтра' },
  { id: 20, title: 'Уходовый набор для лица, 4 предмета', category: 'beauty', price: 3290, oldPrice: 4190, rating: 4.6, reviews: 388, emoji: '🧴', delivery: 'завтра' },
  { id: 21, title: 'Фен для волос 2200 Вт', category: 'beauty', price: 4990, rating: 4.5, reviews: 190, emoji: '💨', delivery: 'послезавтра' },
  { id: 22, title: 'Термокружка 450 мл, сталь', category: 'home', price: 1490, rating: 4.8, reviews: 621, emoji: '🍶', delivery: 'завтра' },
]

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'popular', label: 'Популярные' },
  { key: 'cheap', label: 'Сначала дешёвые' },
  { key: 'expensive', label: 'Сначала дорогие' },
  { key: 'rating', label: 'По рейтингу' },
  { key: 'discount', label: 'По размеру скидки' },
]
