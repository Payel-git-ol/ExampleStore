<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products, productBundles, reviews as allReviews } from '../data/seed'
import { addToCart } from '../stores/cart'
import { addRecentlyViewed } from '../stores/recentlyViewed'
import ProductCard from '../components/storefront/ProductCard.vue'
import { Star, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const slug = computed(() => route.params.slug as string)
const product = computed(() => products.find((p) => p.slug === slug.value) ?? products[0])

const activeImage = ref(0)
const selectedColor = ref('')
const selectedSize = ref('')
const qty = ref(1)
const tab = ref('description')

watch(product, (p) => {
  activeImage.value = 0
  selectedColor.value = p.variants.find((v) => v.type === 'color')?.value ?? ''
  selectedSize.value = p.variants.find((v) => v.type === 'size')?.value ?? ''
  addRecentlyViewed(p)
}, { immediate: true })

const colors = computed(() => product.value.variants.filter((v) => v.type === 'color'))
const sizes = computed(() => product.value.variants.filter((v) => v.type === 'size'))
const price = computed(() => product.value.salePrice ?? product.value.price)
const productReviews = computed(() => allReviews.filter((r) => r.productId === product.value.id))
const bundle = computed(() => productBundles.find((b) => b.productId === product.value.id))
const companions = computed(() =>
  bundle.value ? products.filter((p) => bundle.value!.companionIds.includes(p.id)) : []
)

function prevImg() { activeImage.value = (activeImage.value - 1 + product.value.images.length) % product.value.images.length }
function nextImg() { activeImage.value = (activeImage.value + 1) % product.value.images.length }
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <button @click="router.back()" class="text-sm text-muted-foreground hover:text-foreground mb-4 inline-flex items-center gap-1">
      <ChevronLeft :size="16" /> Back
    </button>
    <div class="grid md:grid-cols-2 gap-8">
      <div>
        <div class="relative aspect-square overflow-hidden rounded-2xl bg-muted">
          <img :src="product.images[activeImage] ?? product.image" :alt="product.name" class="h-full w-full object-cover" />
          <button v-if="product.images.length > 1" @click="prevImg" class="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow"><ChevronLeft :size="18" /></button>
          <button v-if="product.images.length > 1" @click="nextImg" class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow"><ChevronRight :size="18" /></button>
        </div>
        <div class="mt-3 flex gap-2 overflow-x-auto">
          <button v-for="(img, i) in product.images" :key="i" @click="activeImage = i"
            class="h-16 w-16 shrink-0 overflow-hidden rounded-lg border" :class="i === activeImage ? 'border-primary' : 'border-border'">
            <img :src="img" alt="" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>
      <div>
        <p class="text-sm text-muted-foreground">{{ product.brand }}</p>
        <h1 class="text-3xl font-heading font-bold mt-1">{{ product.name }}</h1>
        <div class="mt-2 flex items-center gap-2 text-sm">
          <div class="flex">
            <Star v-for="i in 5" :key="i" :size="14" :class="i <= Math.round(product.rating) ? 'fill-primary text-primary' : 'text-muted-foreground'" />
          </div>
          <span class="text-muted-foreground">{{ product.rating }} ({{ product.reviewCount }} reviews)</span>
        </div>
        <div class="mt-4 flex items-baseline gap-3">
          <span class="text-2xl font-bold">${{ price.toFixed(2) }}</span>
          <span v-if="product.salePrice" class="text-muted-foreground line-through">${{ product.price.toFixed(2) }}</span>
        </div>
        <p class="mt-4 text-muted-foreground">{{ product.description }}</p>

        <div v-if="colors.length" class="mt-6">
          <p class="text-sm font-medium mb-2">Color</p>
          <div class="flex gap-2">
            <button v-for="c in colors" :key="c.id" @click="selectedColor = c.value"
              class="h-8 w-8 rounded-full border-2" :class="selectedColor === c.value ? 'border-primary' : 'border-border'"
              :style="{ background: c.value }" :title="c.name"></button>
          </div>
        </div>

        <div v-if="sizes.length" class="mt-4">
          <p class="text-sm font-medium mb-2">Size</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="s in sizes" :key="s.id" @click="selectedSize = s.value"
              class="rounded-lg border px-3 py-1.5 text-sm" :class="selectedSize === s.value ? 'border-primary bg-primary/10' : 'border-border'">
              {{ s.name }}
            </button>
          </div>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <div class="flex items-center border border-border rounded-lg">
            <button @click="qty = Math.max(1, qty-1)" class="px-3 py-2">-</button>
            <span class="px-3">{{ qty }}</span>
            <button @click="qty++" class="px-3 py-2">+</button>
          </div>
          <button @click="addToCart(product, qty)" class="flex-1 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Add to cart
          </button>
        </div>

        <div class="mt-8 border-t border-border pt-6">
          <div class="flex gap-4 border-b border-border">
            <button v-for="t in ['description','specs','reviews']" :key="t" @click="tab = t"
              class="pb-2 text-sm font-medium" :class="tab === t ? 'border-b-2 border-primary text-foreground' : 'text-muted-foreground'">
              {{ t.charAt(0).toUpperCase() + t.slice(1) }}
            </button>
          </div>
          <div class="py-4 text-sm">
            <template v-if="tab === 'description'">
              <p class="whitespace-pre-line text-muted-foreground">{{ product.longDescription }}</p>
              <ul v-if="product.features" class="mt-4 list-disc pl-5 space-y-1">
                <li v-for="f in product.features" :key="f">{{ f }}</li>
              </ul>
            </template>
            <template v-else-if="tab === 'specs'">
              <dl class="grid grid-cols-2 gap-2">
                <div v-for="(v,k) in product.specs" :key="k" class="border-b border-border py-2">
                  <dt class="text-muted-foreground">{{ k }}</dt>
                  <dd class="font-medium">{{ v }}</dd>
                </div>
              </dl>
            </template>
            <template v-else>
              <div class="space-y-4">
                <div v-for="r in productReviews" :key="r.id" class="border-b border-border pb-4">
                  <div class="flex items-center gap-2">
                    <span class="font-medium">{{ r.author }}</span>
                    <div class="flex">
                      <Star v-for="i in 5" :key="i" :size="12" :class="i <= r.rating ? 'fill-primary text-primary' : 'text-muted-foreground'" />
                    </div>
                  </div>
                  <p class="mt-1 font-medium">{{ r.title }}</p>
                  <p class="text-muted-foreground">{{ r.body }}</p>
                </div>
                <p v-if="productReviews.length === 0" class="text-muted-foreground">No reviews yet.</p>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>

    <section v-if="companions.length" class="mt-16">
      <h2 class="text-2xl font-heading font-bold mb-6">Frequently bought together</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ProductCard v-for="p in companions" :key="p.id" :product="p" />
      </div>
    </section>
  </div>
</template>
