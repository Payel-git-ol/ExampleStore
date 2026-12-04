<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
function go(path: string) { router.push(path) }
</script>

<template>
  <footer class="border-t border-border bg-muted/30 mt-16">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 class="font-heading font-bold mb-3">ExampleMarket</h3>
          <p class="text-sm text-muted-foreground">Fashion & lifestyle storefront.</p>
        </div>
        <div>
          <h4 class="font-semibold text-sm mb-3">Shop</h4>
          <ul class="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" @click.prevent="go('/products')" class="hover:text-foreground">All Products</a></li>
            <li><a href="#" @click.prevent="go('/categories/men')" class="hover:text-foreground">Men</a></li>
            <li><a href="#" @click.prevent="go('/categories/women')" class="hover:text-foreground">Women</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold text-sm mb-3">Help</h4>
          <ul class="space-y-2 text-sm text-muted-foreground">
            <li>Shipping & Returns</li>
            <li>Size Guide</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold text-sm mb-3">Newsletter</h4>
          <p class="text-sm text-muted-foreground">Get updates on new arrivals.</p>
        </div>
      </div>
      <div class="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © 2026 ExampleMarket. All rights reserved.
      </div>
    </div>
  </footer>
</template>
