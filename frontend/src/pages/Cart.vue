<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { cartItems, cartSubtotal, removeFromCart, updateCartQuantity, clearCart } from '../stores/cart'
import ProductCard from '../components/storefront/ProductCard.vue'
import { products } from '../data/seed'
import { Trash2 } from 'lucide-vue-next'

const router = useRouter()
const shipping = computed(() => cartSubtotal.value > 100 ? 0 : 9.99)
const tax = computed(() => cartSubtotal.value * 0.08)
const total = computed(() => cartSubtotal.value + shipping.value + tax.value)
const suggested = products.slice(0, 4)
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-heading font-bold mb-6">Your Cart</h1>
    <div v-if="cartItems.length === 0">
      <p class="text-muted-foreground">Your cart is empty.</p>
      <button @click="router.push('/products')" class="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">Continue shopping</button>
    </div>
    <div v-else class="grid md:grid-cols-3 gap-8">
      <div class="md:col-span-2 space-y-4">
        <div v-for="item in cartItems" :key="item.id" class="flex gap-4 rounded-xl border border-border p-4">
          <img :src="item.product.image" :alt="item.product.name" class="h-24 w-20 object-cover rounded-lg" />
          <div class="flex-1">
            <h3 class="font-medium">{{ item.product.name }}</h3>
            <p class="text-sm text-muted-foreground">{{ item.product.brand }}</p>
            <p class="mt-1 font-semibold">${{ (item.product.salePrice ?? item.product.price).toFixed(2) }}</p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <button @click="removeFromCart(item.id)" class="text-muted-foreground hover:text-destructive"><Trash2 :size="16" /></button>
            <div class="flex items-center border border-border rounded-lg">
              <button @click="updateCartQuantity(item.id, item.quantity - 1)" class="px-2 py-1">-</button>
              <span class="px-2">{{ item.quantity }}</span>
              <button @click="updateCartQuantity(item.id, item.quantity + 1)" class="px-2 py-1">+</button>
            </div>
          </div>
        </div>
        <button @click="clearCart" class="text-sm text-muted-foreground hover:text-destructive">Clear cart</button>
      </div>
      <div class="rounded-xl border border-border p-6 h-fit">
        <h2 class="font-heading font-bold mb-4">Order Summary</h2>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between"><span>Subtotal</span><span>${{ cartSubtotal.toFixed(2) }}</span></div>
          <div class="flex justify-between"><span>Shipping</span><span>{{ shipping === 0 ? 'Free' : '$' + shipping.toFixed(2) }}</span></div>
          <div class="flex justify-between"><span>Tax</span><span>${{ tax.toFixed(2) }}</span></div>
          <div class="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span>${{ total.toFixed(2) }}</span></div>
        </div>
        <button class="mt-6 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
          Checkout
        </button>
        <p class="mt-2 text-xs text-muted-foreground text-center">Demo only — no real checkout.</p>
      </div>
    </div>

    <section class="mt-16">
      <h2 class="text-2xl font-heading font-bold mb-6">You may also like</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ProductCard v-for="p in suggested" :key="p.id" :product="p" />
      </div>
    </section>
  </div>
</template>
