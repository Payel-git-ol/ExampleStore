<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search, ShoppingCart, Menu, X, Sun, Moon } from 'lucide-vue-next'
import { cartCount } from '../../stores/cart'

const router = useRouter()
const route = useRoute()
const mobileOpen = ref(false)
const searchQuery = ref('')
const dark = ref(false)

onMounted(() => {
  dark.value = document.documentElement.classList.contains('dark')
})

function toggleTheme() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  localStorage.setItem('theme', dark.value ? 'dark' : 'light')
}

function submitSearch(e?: Event) {
  e?.preventDefault()
  if (searchQuery.value.trim()) {
    router.push({ name: 'search', query: { q: searchQuery.value.trim() } })
    mobileOpen.value = false
  }
}

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Men', to: '/categories/men' },
  { label: 'Women', to: '/categories/women' },
  { label: 'Footwear', to: '/categories/footwear' },
  { label: 'Accessories', to: '/categories/accessories' },
]
</script>

<template>
<header class="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur">
  <div class="container mx-auto flex h-16 items-center gap-4 px-4">
    <button class="md:hidden" @click="mobileOpen = !mobileOpen" aria-label="Menu">
      <component :is="mobileOpen ? X : Menu" :size="20" />
    </button>
    <RouterLink to="/" class="font-heading text-xl font-bold tracking-tight">ExampleMarket</RouterLink>
    <nav class="hidden md:flex items-center gap-6 ml-6">
      <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to"
        class="text-sm font-medium hover:text-primary transition-colors"
        :class="route.path === link.to ? 'text-primary' : 'text-muted-foreground'">
        {{ link.label }}
      </RouterLink>
    </nav>
    <form @submit="submitSearch" class="hidden md:flex flex-1 max-w-sm ml-auto items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1.5">
      <Search :size="16" class="text-muted-foreground" />
      <input v-model="searchQuery" placeholder="Search products..." class="bg-transparent outline-none text-sm flex-1" />
    </form>
    <button @click="toggleTheme" class="ml-2 p-2 rounded-full hover:bg-muted" aria-label="Toggle theme">
      <component :is="dark ? Sun : Moon" :size="18" />
    </button>
    <RouterLink to="/cart" class="relative p-2 rounded-full hover:bg-muted" aria-label="Cart">
      <ShoppingCart :size="20" />
      <span v-if="cartCount > 0" class="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
        {{ cartCount }}
      </span>
    </RouterLink>
  </div>
  <div v-if="mobileOpen" class="md:hidden border-t border-border bg-background px-4 py-3 space-y-2">
    <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to" @click="mobileOpen = false"
      class="block py-2 text-sm font-medium">{{ link.label }}</RouterLink>
    <form @submit="submitSearch" class="flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1.5">
      <Search :size="16" class="text-muted-foreground" />
      <input v-model="searchQuery" placeholder="Search..." class="bg-transparent outline-none text-sm flex-1" />
    </form>
  </div>
</header>
</template>
