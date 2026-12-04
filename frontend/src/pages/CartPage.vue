<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCart } from '../composables/useCart'

const cart = useCart()

// Cart open state - when navigating to /cart page
const cartOpen = ref(window.location.pathname === '/cart')

watch(
  () => cartOpen.value,
  (isOpen) => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }
)

// Local formatter
const formatter = new Intl.NumberFormat('ru-RU')

function formatPrice(value: number) {
  return `${formatter.format(value)} ₽`
}

const { lines, totalPrice, remove } = cart
</script>

<template>
  <main class="container main main--cart">
    <div class="main__head">
      <h1 class="main__title">Корзина</h1>
      <button type="button" class="action__close" @click="cartOpen = false" aria-label="Закрыть корзину">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <!-- Empty state -->
    <p v-if="!lines.length" class="main__empty" style="text-align: center; padding: 80px 0;">
      Корзина пуста. Добавьте товары, кликая на кнопку «В корзину» на карточках товаров.
    </p>

    <!-- Cart items -->
    <div v-else class="cart-grid">
      <ul class="cart-list">
        <li v-for="line in lines" :key="line.product.id" class="cart-item">
          <div class="cart-item__thumb">{{ line.product.emoji }}</div>
          <div class="cart-item__info">
            <p class="cart-item__title">{{ line.product.title }}</p>
            <p class="cart-item__meta">{{ line.qty }} × {{ formatPrice(line.product.price) }}</p>
          </div>
          <div class="cart-item__price">{{ formatPrice(line.product.price * line.qty) }}</div>
          <button type="button" class="cart-item__remove" @click="remove(line.product)">Удалить</button>
        </li>
      </ul>
    </div>

    <!-- Summary -->
    <footer v-if="lines.length" class="cart-summary">
      <div class="summary__row">
        <span>Итого</span>
        <strong>{{ formatPrice(totalPrice) }}</strong>
      </div>
      <button type="button" class="summary__button" @click="cartOpen = false">
        Продолжить покупки
      </button>
    </footer>

    <p v-if="!lines.length" class="main__empty" style="text-align: center; color: var(--muted); margin-top: 40px;">
      Ваша корзина пуста
    </p>
  </main>
</template>

<style scoped>
.main {
  padding: 24px 0;
}

.main--cart {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 20px;
}

.main__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.main__title {
  margin: 0;
  font-size: 1.6rem;
  letter-spacing: -0.02em;
}

.action__close {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  padding: 4px;
}

.action__close:hover {
  background: var(--field);
  color: var(--text);
}

.main__empty {
  padding: 40px 0;
  text-align: center;
  color: var(--muted);
  font-size: 0.9rem;
}

.cart-grid {
  margin: 32px 0;
}

.cart-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.cart-item {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item__thumb {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 10px;
  background: var(--field);
  font-size: 1.8rem;
}

.cart-item__info {
  flex: 1;
  min-width: 0;
}

.cart-item__title {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.3;
}

.cart-item__meta {
  font-size: 0.8rem;
  color: var(--muted);
  margin-top: 4px;
}

.cart-item__price {
  font-size: 0.95rem;
  font-weight: 800;
  text-align: right;
}

.cart-item__remove {
  border: none;
  background: none;
  padding: 0;
  color: var(--muted);
  font: inherit;
  font-size: 0.75rem;
  cursor: pointer;
}

.cart-item__remove:hover {
  color: var(--accent);
}

.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.summary__row {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
}

.summary__row span {
  color: var(--muted);
}

.summary__row b {
  font-size: 1.2rem;
  color: var(--text);
}

.summary__button {
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.summary__button:hover {
  background: var(--accent-hover);
}
</style>