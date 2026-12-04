<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../types/product'
import { useCart } from '../composables/useCart'

const props = defineProps<{ product: Product; isInCart: boolean }>()
const emit = defineEmits<{ add: [product: Product] }>()

const { lines } = useCart()

const cartQty = computed(() => {
  const line = lines.find((l) => l.product.id === props.product.id)
  return line ? line.qty : 0
})

const formatter = new Intl.NumberFormat('ru-RU')

function formatPrice(value: number) {
  return `${formatter.format(value)} ₽`
}

function plural(count: number, forms: [string, string, string]) {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}

const href = computed(() => `/product/${props.product.id}`)

const discount = computed(() =>
  props.product.oldPrice
    ? Math.round((1 - props.product.price / props.product.oldPrice) * 100)
    : 0,
)

const mediaStyle = computed(() => {
  const { color } = (window as any).categoryById?.(props.product.category) || {}
  return { background: `linear-gradient(150deg, ${color}12, ${color}2b)` }
})
</script>

<template>
  <article :class="['card', { 'card--in-cart': props.isInCart }]">
    <div class="card__top">
      <a
        class="card__media"
        :href="href"
        target="_blank"
        rel="noopener"
        :aria-label="`Открыть товар: ${product.title}`"
        :style="mediaStyle"
      >
        <span class="card__emoji" aria-hidden="true">{{ product.emoji }}</span>
      </a>

      <button
        type="button"
        :class="['card__add', { 'card__added': props.isInCart }]"
        :aria-label="props.isInCart ? 'В корзине' : 'Добавить в корзину'"
        @click="emit('add', product)"
      >
        <svg
          v-if="!props.isInCart"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4h2.4l1.2 9.3a2 2 0 0 0 2 1.7h7.7a2 2 0 0 0 2-1.6L20 7H6.2"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle cx="10" cy="19" r="1.4" fill="currentColor" />
          <circle cx="17" cy="19" r="1.4" fill="currentColor" />
        </svg>
        <span v-else class="card__added-check">{{ cartQty }}</span>
      </button>
    </div>

    <a class="card__prices" :href="href" target="_blank" rel="noopener">
      <span class="card__price card__price--discount">{{ formatPrice(product.price) }}</span>
      <span v-if="product.oldPrice" class="card__old">{{ formatPrice(product.oldPrice) }}</span>
      <span v-if="discount" class="card__discount-pct">−{{ discount }}%</span>
    </a>

    <a class="card__title" :href="href" target="_blank" rel="noopener">{{ product.title }}</a>

    <div class="card__meta">
      <span class="card__rating">
        <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
          />
        </svg>
        {{ product.rating.toFixed(1) }}
      </span>
      <span class="card__reviews">{{ product.reviews }} {{ plural(product.reviews, ['отзыв', 'отзыва', 'отзывов']) }}</span>
    </div>

    <p class="card__delivery">{{ product.delivery }}</p>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 12px 16px;
  background: var(--surface);
  border-radius: 14px;
}

.card--in-cart {
  border: 2px solid var(--accent);
  box-shadow: 0 0 0 1px var(--accent-soft);
}

.card__top {
  position: relative;
}

.card__media {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  text-decoration: none;
  margin: 0;
}

.card__emoji {
  font-size: clamp(2.5rem, 5vw, 3.4rem);
  filter: drop-shadow(0 4px 10px rgba(20, 16, 36, 0.12));
}

.card__add {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  cursor: pointer;
}

/* When already in cart, show count */
.card__added-check {
  font-size: 0.9rem;
  font-weight: 800;
  color: #fff;
}

/* Button style when in cart */
.card__add.card__added {
  background: #FF4500;
}

.card__prices {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
  text-decoration: none;
  width: 100%;
  box-sizing: border-box;
}

.card__price {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--text);
}

.card__price--discount {
  color: #FF4500;
}

.card__old {
  font-size: 1rem;
  color: var(--muted);
  text-decoration: line-through;
}

.card__discount-pct {
  font-size: 1rem;
  font-weight: 700;
  color: #FF4500;
}

.card__title {
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--text);
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 3.6em;
  padding: 0;
  margin: 0;
  width: 100%;
  box-sizing: border-box;
}

.card__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--muted);
  width: 100%;
  box-sizing: border-box;
}

.card__rating {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-weight: 600;
  color: var(--text);
}

.card__rating svg {
  color: #f5a623;
}

.card__reviews {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card__delivery {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--accent);
}
</style>