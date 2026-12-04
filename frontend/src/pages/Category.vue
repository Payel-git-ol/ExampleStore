<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { categories, products } from '../data/seed'
import ProductCard from '../components/storefront/ProductCard.vue'

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const category = computed(() => categories.find((c) => c.slug === slug.value))
const items = computed(() =>
  products.filter((p) => p.category.toLowerCase() === (category.value?.name ?? slug.value).toLowerCase())
)
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-heading font-bold">{{ category?.name ?? slug }}</h1>
      <p class="text-muted-foreground mt-1">{{ category?.description }}</p>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="p in items" :key="p.id" :product="p" />
    </div>
    <p v-if="items.length === 0" class="text-muted-foreground">No products found.</p>
  </div>
</template>
