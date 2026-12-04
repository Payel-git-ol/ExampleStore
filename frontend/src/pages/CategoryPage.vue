<script setup lang="ts">
import { computed, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps<{
  categoryId?: string
  query?: string
}>()

// Get category from props or URL params
const urlParams = new URLSearchParams(window.location.search)
const catFromProps = props.categoryId
const catFromUrl = urlParams.get('category')
// Priority: prop > URL param > 'all'
const categoryId = ref<string>(catFromProps || catFromUrl || 'all')

// Search query: prop > URL param
const searchQuery = ref(props.query || urlParams.get('q') || '')

// Products for this category
const productsList = computed(() => {
  const cat = categoryId.value === 'all' ? undefined : categoryId.value
  return (window as any).productsInCategory?.(cat) || []
})

// Filter by search query
const filteredProducts = computed(() => {
  const needle = (searchQuery.value || '').trim().toLowerCase()
  return (productsList.value || []).filter((p: any) => {
    if (needle && !p.title.toLowerCase().includes(needle)) return false
    return true
  })
})

// Heading
const pageHeading = computed(() => {
  if (categoryId.value === 'all') return 'Все товары'
  return 'Каталог: ' + (categoryId.value || 'все')
})

// Helper: check if product is in cart
function isProductInCart(productId: number) {
  return (window as any).lines?.value?.some?.((l: any) => l.product.id === productId) || false
}
</script>

<template>
  <main class="container main">
    <div class="main__head">
      <h1 class="main__title">{{ pageHeading }}</h1>
      <p class="main__subtitle">Демонстрационный каталог — товары появятся позже</p>
    </div>

    <div class="grid">
      <p v-if="!filteredProducts.length" class="main__empty">
        Товары не найдены.
      </p>

      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        :isInCart="isProductInCart(product.id)"
      />
    </div>
  </main>
</template>

<style scoped>
.main {
  padding: 24px 0;
}

.main__head {
  margin-bottom: 24px;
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
  padding: 40px 0;
  text-align: center;
  color: var(--muted);
  font-size: 0.9rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
</style>