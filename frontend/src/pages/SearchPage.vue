<script setup lang="ts">
import { computed, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps<{
  query?: string
}>()

// Get search query from props or URL params
const urlParams = new URLSearchParams(window.location.search)
const q = ref(props.query || urlParams.get('q') || '')

// All demo products
const allProducts = (window as any).products || []

// Filtered products - show all if no query
const filteredProducts = computed(() => {
  if (q.value.trim().length === 0) return allProducts
  const needle = q.value.toLowerCase()
  return allProducts.filter((p: any) => {
    return p.title.toLowerCase().includes(needle) ||
           (p.category && p.category.toLowerCase().includes(needle))
  })
})

// Heading
const pageHeading = computed(() => {
  if (q.value.trim().length === 0) return 'Поиск'
  return `Результаты по запросу: "${q.value}"`
})
</script>

<template>
  <main class="container main main--search">
    <div class="main__head">
      <h1 class="main__title">{{ pageHeading }}</h1>
    </div>

    <div class="search-container">
      <!-- Search form -->
      <div class="search-box">
        <input
          class="search-input"
          type="search"
          placeholder="Что ищем на ExampleStore?"
          v-model="q"
        />
        <button class="search-button" @click="q = ''">Очистить</button>
      </div>

      <!-- Results -->
      <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          :isInCart="false"
        />
    </div>
  </main>
</template>

<style scoped>
.main {
  padding: 24px 0;
}

.main--search {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 20px;
}

.main__head {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.main__title {
  margin: 0;
  font-size: 1.6rem;
  letter-spacing: -0.02em;
}

.search-container {
  max-width: 600px;
  margin: 0 auto 32px;
}

.search-box {
  position: relative;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  font: inherit;
  font-size: 0.92rem;
  color: var(--text);
  background: transparent;
  outline: none;
  border: none;
}

.search-button {
  padding: 12px 16px;
  border: none;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.search-button:hover {
  background: var(--accent-hover);
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  width: 100%;
}
</style>