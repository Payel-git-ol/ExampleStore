<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SortBar from './components/SortBar.vue'
import ProductCard from './components/ProductCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import ProductPage from './pages/ProductPage.vue'
import { categories, categoryById, products } from './data/catalog'
import type { CategoryId, Product, SortKey } from './types/product'
import { useCart } from './composables/useCart'

const params = new URLSearchParams(window.location.search)

const query = ref(params.get('q') ?? '')
const activeCategory = ref<CategoryId | 'all'>(
  categories.some((category) => category.id === params.get('category'))
    ? (params.get('category') as CategoryId)
    : 'all',
)
const sort = ref<SortKey>('popular')
const cartOpen = ref(false)

const { lines, totalCount, add, decrease, remove } = useCart()

/** /product/12 — без роутера, разбираем путь вручную. */
const currentProduct = computed<Product | null>(() => {
  const match = window.location.pathname.match(/^\/product\/(\d+)\/?$/)

  if (!match) return null

  return products.find((product) => product.id === Number(match[1])) ?? null
})

const notFound = computed(() => window.location.pathname !== '/' && !currentProduct.value)

function discountOf(product: Product) {
  return product.oldPrice ? 1 - product.price / product.oldPrice : 0
}

// Check if product is in cart by ID
function isProductInCart(productId: number) {
  const found = lines.find((l) => l.product.id === productId)
  return found != null
}

function selectCategory(id: CategoryId | 'all') {
  if (currentProduct.value) {
    window.location.href = id === 'all' ? '/' : `/?category=${id}`
    return
  }

  // На главной — меняем состояние без изменения URL
  activeCategory.value = id
}

function submitSearch() {
  if (currentProduct.value) {
    window.location.href = `/?q=${encodeURIComponent(query.value)}`
    return
  }
  // На главной — фильтруем на лету
}

const visibleProducts = computed(() => {
  const needle = query.value.trim().toLowerCase()

  const filtered = products.filter((product) => {
    const matchesCategory =
      activeCategory.value === 'all' || product.category === activeCategory.value
    const matchesQuery = !needle || product.title.toLowerCase().includes(needle)
    return matchesCategory && matchesQuery
  })

  return filtered.sort((a, b) => {
    switch (sort.value) {
      case 'cheap':
        return a.price - b.price
      case 'expensive':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'discount':
        return discountOf(b) - discountOf(a)
      default:
        return b.reviews - a.reviews
    }
  })
})

const heading = computed(() =>
  activeCategory.value === 'all' ? 'Все товары' : categoryById(activeCategory.value).title,
)
</script>

<template>
  <SiteHeader
    :query="query"
    :active-category="activeCategory"
    :cart-count="totalCount"
    @update:query="query = $event"
    @select-category="selectCategory"
    @search="submitSearch"
    @open-cart="cartOpen = true"
  />

  <ProductPage
    v-if="currentProduct"
    :product="currentProduct"
    @open-cart="cartOpen = true"
  />

  <main v-else-if="notFound" class="container notfound">
    <h1>Страница не найдена</h1>
    <p>Такого товара нет. <a href="/">Вернуться в каталог</a></p>
  </main>

  <main v-else class="container main">
    <div class="main__head">
      <h1 class="main__title">{{ heading }}</h1>
      <p class="main__subtitle">Демонстрационный каталог — товары появятся позже</p>
    </div>

    <SortBar :sort="sort" :count="visibleProducts.length" @update:sort="sort = $event" />

    <p v-if="!visibleProducts.length" class="main__empty">
      Ничего не нашлось. Попробуйте другой запрос или категорию.
    </p>

    <div v-else class="grid">
      <ProductCard
        v-for="product in visibleProducts"
        :key="product.id"
        :product="product"
        :isInCart="isProductInCart(product.id)"
        @add="add"
      />
    </div>
  </main>

  <CartDrawer
    :open="cartOpen"
    :lines="lines"
    @close="cartOpen = false"
    @increase="add"
    @decrease="decrease"
    @remove="remove"
  />

  <CartPage
    v-if="cartOpen"
    @close="cartOpen = false"
  />
</template>

<style scoped>
.main {
  padding-top: 24px;
  padding-bottom: 48px;
}

.main__head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.main__title {
  margin: 0;
  font-size: 1.6rem;
  letter-spacing: -0.02em;
}

.main__subtitle {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.main__empty {
  padding: 60px 0;
  text-align: center;
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.notfound {
  padding: 80px 20px;
  text-align: center;
}

.notfound h1 {
  margin: 0 0 8px;
  font-size: 1.5rem;
}

.notfound a {
  color: var(--accent);
}
</style>