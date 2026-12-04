<script setup lang="ts">
import { ref, computed } from 'vue'
import { categories, products } from '../data/seed'
import ProductCard from '../components/storefront/ProductCard.vue'

const sort = ref('featured')
const categoryFilter = ref('all')
const brandFilter = ref('all')

const brands = [...new Set(products.map((p) => p.brand))]

const filtered = computed(() => {
  let list = [...products]
  if (categoryFilter.value !== 'all') list = list.filter((p) => p.category.toLowerCase() === categoryFilter.value.toLowerCase())
  if (brandFilter.value !== 'all') list = list.filter((p) => p.brand === brandFilter.value)
  if (sort.value === 'price-asc') list.sort((a,b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price))
  else if (sort.value === 'price-desc') list.sort((a,b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price))
  else if (sort.value === 'rating') list.sort((a,b) => b.rating - a.rating)
  return list
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <h1 class="text-2xl font-heading font-bold">All Products</h1>
      <div class="flex flex-wrap gap-3">
        <select v-model="categoryFilter" class="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          <option value="all">All categories</option>
          <option v-for="c in categories" :key="c.id" :value="c.name">{{ c.name }}</option>
        </select>
        <select v-model="brandFilter" class="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          <option value="all">All brands</option>
          <option v-for="b in brands" :key="b" :value="b">{{ b }}</option>
        </select>
        <select v-model="sort" class="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
    </div>
  </div>
</template>
