<script setup lang="ts">
import { useRouter } from 'vue-router'
import { categories, products } from '../data/seed'
import ProductCard from '../components/storefront/ProductCard.vue'

const router = useRouter()
const trending = products.filter((p) => p.tags.includes('new-arrival') || p.rating >= 4.7).slice(0, 8)
const deals = products.filter((p) => p.salePrice).slice(0, 4)
const ugc = products.slice(0, 6).map((p) => p.image)
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="container mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p class="text-sm uppercase tracking-widest text-muted-foreground mb-3">New Season</p>
        <h1 class="text-4xl md:text-6xl font-heading font-bold leading-tight">Dress the moment.</h1>
        <p class="mt-4 text-muted-foreground max-w-md">
          Curated fashion and lifestyle pieces for every occasion. Explore our latest arrivals and timeless essentials.
        </p>
        <div class="mt-6 flex gap-3">
          <button @click="router.push('/products')" class="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Shop now
          </button>
          <button @click="router.push('/categories/women')" class="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted">
            Women
          </button>
        </div>
      </div>
      <div class="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <img src="/images/hero-woman.jpg" alt="Hero" class="h-full w-full object-cover" />
      </div>
    </div>
  </section>

  <section class="container mx-auto px-4 py-12">
    <h2 class="text-2xl font-heading font-bold mb-6">Shop by category</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <button v-for="cat in categories" :key="cat.id" @click="router.push('/categories/' + cat.slug)"
        class="group relative overflow-hidden rounded-xl aspect-[3/4]">
        <img :src="cat.image" :alt="cat.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div class="absolute bottom-4 left-4 text-white">
          <h3 class="font-heading text-xl font-bold">{{ cat.name }}</h3>
          <p class="text-xs opacity-80">{{ cat.description }}</p>
        </div>
      </button>
    </div>
  </section>

  <section v-if="deals.length" class="container mx-auto px-4 py-12">
    <h2 class="text-2xl font-heading font-bold mb-6">Deals of the week</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard v-for="p in deals" :key="p.id" :product="p" />
    </div>
  </section>

  <section class="container mx-auto px-4 py-12">
    <h2 class="text-2xl font-heading font-bold mb-6">Trending now</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard v-for="p in trending" :key="p.id" :product="p" />
    </div>
  </section>

  <section class="container mx-auto px-4 py-12">
    <h2 class="text-2xl font-heading font-bold mb-6">As seen on you</h2>
    <div class="grid grid-cols-3 md:grid-cols-6 gap-2">
      <div v-for="(img, i) in ugc" :key="i" class="aspect-square overflow-hidden rounded-lg">
        <img :src="img" alt="" loading="lazy" class="h-full w-full object-cover" />
      </div>
    </div>
  </section>
</template>
