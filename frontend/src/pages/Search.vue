<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/seed'
import ProductCard from '../components/storefront/ProductCard.vue'

const route = useRoute()
const q = computed(() => (route.query.q as string) ?? '')

const results = computed(() => {
  const needle = q.value.trim().toLowerCase()
  if (!needle) return products
  return products.filter((p) =>
    (p.name + ' ' + p.brand + ' ' + p.description + ' ' + p.tags.join(' ')).toLowerCase().includes(needle)
  )
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-heading font-bold mb-4">Search</h1>
    <p v-if="q" class="text-muted-foreground mb-6">Results for "{{ q }}"</p>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="p in results" :key="p.id" :product="p" />
    </div>
    <p v-if="results.length === 0" class="text-muted-foreground">No results.</p>
  </div>
</template>
