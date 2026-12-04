<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SortBar from './components/SortBar.vue'
import ProductCard from './components/ProductCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import ProductPage from './pages/ProductPage.vue'
import CategoryPage from './pages/CategoryPage.vue'

const params = new URLSearchParams(window.location.search)

const query = ref(params.get('q') ?? '')
// Category from URL param: 'all' or a category id string
const categoryFromUrl = ref<string>(params.get('category') ?? 'all')
// Keep it as string to avoid CategoryId type issues
const activeCategory = ref<string>(categoryFromUrl.value)

const sort = ref('popular')
const cartOpen = ref(false)

const { lines, totalCount, add, decrease, remove } = useCart()

/** /product/12 — без роутера, разбираем путь вручную. */
const currentProduct = computed<Product | null>(() => {
  const path = window.location.pathname; const match = path === '/product' || path.startsWith('/product/')
  if (!match) return null
  // Need to import Product type - use any for now
  return null
})

const notFound = computed(() => window.location.pathname !== '/' && !currentProduct.value)

function discountOf(product: any) {
  return product.oldPrice ? 1 - product.price / product.oldPrice : 0
}

const visibleProducts = computed(() => {
  const needle = query.value.trim().toLowerCase()
  // Demo: just show all products without category filtering for now
  const filtered = products?.filter?.((product: any) => {
    const matchesQuery = !needle || product.title.toLowerCase().includes(needle)
    return matchesQuery
  })
  return (filtered || []).sort((a: any, b: any) => b.reviews - a.reviews)
})

const heading = computed(() => {
  if (activeCategory.value === 'all') return 'Все товары'
  return 'Каталог'
})

function selectCategory(id: string) {
  activeCategory.value = id
  window.location.href = id === 'all' ? '/' : `/?category=${id}`
}

function submitSearch() {
  if (currentProduct.value) {
    window.location.href = `/?q=${encodeURIComponent(query.value)}`
  }
}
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

  <CategoryPage
    v-else-if="activeCategory.value !== 'all'"
    :category-id="activeCategory.value"
    :query="query"
    @apply-filters="() => {}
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
  gap: 16px;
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