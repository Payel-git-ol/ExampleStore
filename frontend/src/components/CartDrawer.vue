<script setup lang="ts">
import { computed, watch } from 'vue'
import type { Product } from '../types/product'
import type { CartLine } from '../composables/useCart'

const props = defineProps<{
  open: boolean
  lines: CartLine[]
}>()

const emit = defineEmits<{
  close: []
  increase: [product: Product]
  decrease: [product: Product]
  remove: [product: Product]
}>()

const formatter = new Intl.NumberFormat('ru-RU')

function formatPrice(value: number) {
  return `${formatter.format(value)} ₽`
}

const totalCount = computed(() => props.lines.reduce((sum, line) => sum + line.qty, 0))
const totalPrice = computed(() =>
  props.lines.reduce((sum, line) => sum + line.qty * line.product.price, 0),
)

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Корзина"
      tabindex="-1"
      @click.self="emit('close')"
      @keydown="onKeydown"
    >
      <aside class="drawer">
        <header class="drawer__head">
          <h2 class="drawer__title">
            Корзина
            <span v-if="totalCount" class="drawer__count">{{ totalCount }}</span>
          </h2>
          <button type="button" class="drawer__close" aria-label="Закрыть" @click="emit('close')">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </header>

        <p v-if="!lines.length" class="drawer__empty">
          Пока пусто — добавьте товары кнопкой на карточке.
        </p>

        <ul v-else class="drawer__list">
          <li v-for="line in lines" :key="line.product.id" class="line">
            <div class="line__thumb" aria-hidden="true">{{ line.product.emoji }}</div>

            <div class="line__info">
              <p class="line__title">{{ line.product.title }}</p>
              <div class="stepper">
                <button type="button" aria-label="Убрать одну штуку" @click="emit('decrease', line.product)">−</button>
                <span class="stepper__value">{{ line.qty }}</span>
                <button type="button" aria-label="Добавить одну штуку" @click="emit('increase', line.product)">+</button>
              </div>
            </div>

            <div class="line__side">
              <span class="line__price">{{ formatPrice(line.product.price * line.qty) }}</span>
              <button type="button" class="line__remove" @click="emit('remove', line.product)">Удалить</button>
            </div>
          </li>
        </ul>

        <footer v-if="lines.length" class="drawer__foot">
          <div class="total">
            <span>Итого</span>
            <b>{{ formatPrice(totalPrice) }}</b>
          </div>
          <button type="button" class="drawer__checkout">Перейти к оформлению</button>
          <p class="drawer__hint">Макет: оформление заказа пока не подключено</p>
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  justify-content: flex-end;
  background: rgba(20, 16, 36, 0.42);
  animation: overlay-in 0.18s ease;
}

.drawer {
  display: flex;
  flex-direction: column;
  width: min(420px, 100%);
  height: 100%;
  background: var(--surface);
  box-shadow: -12px 0 40px rgba(20, 16, 36, 0.18);
  animation: drawer-in 0.22s ease;
}

.drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--border);
}

.drawer__title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 1.15rem;
}

.drawer__count {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
}

.drawer__close {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 9px;
  background: var(--field);
  color: var(--text);
  cursor: pointer;
}

.drawer__close:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.drawer__empty {
  padding: 40px 20px;
  margin: 0;
  color: var(--muted);
  text-align: center;
}

.drawer__list {
  flex: 1;
  list-style: none;
  margin: 0;
  padding: 8px 12px;
  overflow-y: auto;
}

.line {
  display: flex;
  gap: 12px;
  padding: 12px 8px;
  border-bottom: 1px solid var(--border);
}

.line:last-child {
  border-bottom: none;
}

.line__thumb {
  display: grid;
  place-items: center;
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 10px;
  background: var(--field);
  font-size: 1.8rem;
}

.line__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.line__title {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.3;
}

.stepper {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  width: fit-content;
  padding: 2px;
  border-radius: 9px;
  background: var(--field);
}

.stepper button {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: none;
  border-radius: 7px;
  background: var(--surface);
  color: var(--text);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}

.stepper button:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.stepper__value {
  min-width: 22px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
}

.line__side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}

.line__price {
  font-size: 0.95rem;
  font-weight: 800;
}

.line__remove {
  border: none;
  background: none;
  padding: 0;
  color: var(--muted);
  font: inherit;
  font-size: 0.75rem;
  cursor: pointer;
}

.line__remove:hover {
  color: var(--accent);
}

.drawer__foot {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px 20px;
  border-top: 1px solid var(--border);
}

.total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;
}

.total b {
  font-size: 1.2rem;
}

.drawer__checkout {
  padding: 13px 18px;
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

.drawer__checkout:hover {
  background: var(--accent-hover);
}

.drawer__hint {
  margin: 0;
  text-align: center;
  font-size: 0.75rem;
  color: var(--muted);
}

@keyframes overlay-in {
  from {
    opacity: 0;
  }
}

@keyframes drawer-in {
  from {
    transform: translateX(24px);
    opacity: 0;
  }
}
</style>
