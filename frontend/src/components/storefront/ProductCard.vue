<script setup lang="ts">
import { useRouter } from 'vue-router'
import { addToCart } from '../../stores/cart'
import type { Product } from '../../types'

const props = defineProps<{ product: Product }>()
const router = useRouter()
const price = props.product.salePrice ?? props.product.price
const hasSale = !!props.product.salePrice

function open() { router.push('/products/' + props.product.slug) }
</script>

<template>
  <article class="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-lg">
    <a href="#" @click.prevent="open" class="block">
      <div class="aspect-[3/4] overflow-hidden bg-muted">
        <img :src="product.image" :alt="product.name" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
    </a>
    <div class="flex flex-1 flex-col p-4">
      <p class="text-xs text-muted-foreground">{{ product.brand }}</p>
      <h3 class="mt-1 font-medium leading-tight">
        <a href="#" @click.prevent="open" class="hover:underline">{{ product.name }}</a>
      </h3>
      <div class="mt-2 flex items-center gap-2">
        <span class="font-semibold">${{ price.toFixed(2) }}</span>
        <span v-if="hasSale" class="text-sm text-muted-foreground line-through">${{ product.price.toFixed(2) }}</span>
      </div>
      <div class="mt-auto pt-3">
        <button @click="addToCart(product)" class="w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition">
          Add to cart
        </button>
      </div>
    </div>
  </article>
</template>
