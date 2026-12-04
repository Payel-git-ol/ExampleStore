<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchProducts } from './api/client'
import type { Product } from './types/product'

const products = ref<Product[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

function formatPrice(product: Product) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(product.price)
}

onMounted(async () => {
  try {
    products.value = await fetchProducts()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Не удалось загрузить товары'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="page">
    <header class="header">
      <span class="logo">ExampleStore</span>
      <span class="tagline">заготовка витрины</span>
    </header>

    <main class="content">
      <h1>Каталог</h1>
      <p class="lead">
        Это стартовая страница: товары приходят из FastAPI
        (<code>/api/products</code>). Реальные товары появятся позже.
      </p>

      <p v-if="loading" class="state">Загружаем товары…</p>

      <p v-else-if="error" class="state state--error">
        {{ error }}
        <br />
        <small>Проверьте, что бэкенд запущен на http://127.0.0.1:8000</small>
      </p>

      <ul v-else class="grid">
        <li v-for="product in products" :key="product.id" class="card">
          <div class="card__image" aria-hidden="true">
            {{ product.title.charAt(0) }}
          </div>
          <h2 class="card__title">{{ product.title }}</h2>
          <p class="card__description">{{ product.description }}</p>
          <div class="card__footer">
            <span class="card__price">{{ formatPrice(product) }}</span>
            <span v-if="!product.in_stock" class="card__badge">Нет в наличии</span>
          </div>
        </li>
      </ul>
    </main>

    <footer class="footer">
      <span>© {{ new Date().getFullYear() }} ExampleStore</span>
    </footer>
  </div>
</template>
