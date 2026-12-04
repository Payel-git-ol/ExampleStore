<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SortBar from './components/SortBar.vue'
import ProductCard from './components/ProductCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import { categoryById, products } from './data/catalog'
import type { CategoryId, Product, SortKey } from './types/product'
import { useCart } from './composables/useCart'

const query = ref('')
const activeCategory = ref<CategoryId | 'all'>('all')
const sort = ref<SortKey>('popular')
const cartOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')

const { lines, totalCount, add, decrease, remove } = useCart()

function discountOf(product: Product) {
  return product.oldPrice ? 1 - product.price / product.oldPrice : 0
}

// Check if product is in cart by ID
function isProductInCart(productId: number) {
  const found = lines.find((l) => l.product.id === productId)
  return found != null
}

// Изменяем категорию без изменения URL — остаётся /
function setActiveCategory(id: CategoryId | 'all') {
  activeCategory.value = id
  // НЕ меняем window.location — путь остаётся /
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
    @select-category="setActiveCategory"
    @open-cart="cartOpen = true"
  />

  <main class="container main">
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

  <SearchPage
    v-if="searchOpen"
    :query="searchQuery"
    @close="searchOpen = false"
  />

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
</style>
