<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../types/product'
import { categoryById } from '../data/catalog'
import { useCart } from '../composables/useCart'

const props = defineProps<{ product: Product }>()

const emit = defineEmits<{ 'open-cart': [] }>()

const { lines, add } = useCart()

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

const category = computed(() => categoryById(props.product.category))

const discount = computed(() =>
  props.product.oldPrice
    ? Math.round((1 - props.product.price / props.product.oldPrice) * 100)
    : 0,
)

const tint = computed(() => `linear-gradient(150deg, ${category.value.color}12, ${category.value.color}2b)`)

const inCart = computed(
  () => lines.find((line) => line.product.id === props.product.id)?.qty ?? 0,
)

function addToCart() {
  add(props.product)
}

function buyNow() {
  add(props.product)
  emit('open-cart')
}
</script>

<template>
  <main class="container page">
    <nav class="crumbs" aria-label="Хлебные крошки">
      <a href="/">Главная</a>
      <span aria-hidden="true">/</span>
      <a :href="`/?category=${category.id}`">{{ category.title }}</a>
      <span aria-hidden="true">/</span>
      <span class="crumbs__current">{{ product.title }}</span>
    </nav>

    <div class="layout">
      <section class="gallery">
        <div class="gallery__main" :style="{ background: tint }">
          <span class="gallery__emoji" aria-hidden="true">{{ product.emoji }}</span>
        </div>
        <div class="gallery__thumbs">
          <div v-for="n in 4" :key="n" class="gallery__thumb" :style="{ background: tint }">
            <span aria-hidden="true">{{ product.emoji }}</span>
          </div>
        </div>
      </section>

      <section class="info">
        <h1 class="info__title">{{ product.title }}</h1>

        <div class="info__meta">
          <span class="rating">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"
              />
            </svg>
            {{ product.rating.toFixed(1) }}
          </span>
          <span class="info__reviews">
            {{ product.reviews }} {{ plural(product.reviews, ['отзыв', 'отзыва', 'отзывов']) }}
          </span>
          <span class="info__sku">Артикул: {{ product.id }}</span>
        </div>

        <div class="buy">
          <div class="buy__prices">
            <span class="buy__price">{{ formatPrice(product.price) }}</span>
            <span v-if="product.oldPrice" class="buy__old">{{ formatPrice(product.oldPrice) }}</span>
            <span v-if="discount" class="buy__discount">−{{ discount }}%</span>
          </div>
          <p class="buy__hint">Цена с картой ExampleStore</p>

          <div class="buy__actions">
            <button type="button" class="buy__cart" @click="addToCart">
              {{ inCart ? `В корзине: ${inCart}` : 'В корзину' }}
            </button>
            <button type="button" class="buy__now" @click="buyNow">Купить сейчас</button>
          </div>

          <ul class="delivery">
            <li>
              <b>Доставка</b>
              <span>{{ product.delivery }}, в пункт выдачи</span>
            </li>
            <li>
              <b>Продавец</b>
              <span>ExampleStore</span>
            </li>
            <li>
              <b>Возврат</b>
              <span>14 дней на возврат</span>
            </li>
          </ul>
        </div>

        <section class="specs">
          <h2 class="specs__title">Характеристики</h2>
          <dl class="specs__list">
            <div><dt>Категория</dt><dd>{{ category.title }}</dd></div>
            <div><dt>Бренд</dt><dd>ExampleStore</dd></div>
            <div><dt>Артикул</dt><dd>{{ product.id }}</dd></div>
            <div><dt>Наличие</dt><dd>В наличии</dd></div>
          </dl>
        </section>

        <section class="about">
          <h2 class="about__title">Описание</h2>
          <p>
            Демонстрационная карточка товара для макета. Здесь появится настоящее описание,
            когда станут известны товары клиента: состав, размеры, комплектация и условия
            гарантии.
          </p>
        </section>
      </section>
    </div>
  </main>
</template>

<style scoped>
.page {
  padding-top: 16px;
  padding-bottom: 56px;
}

.crumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 20px;
}

.crumbs a {
  color: var(--muted);
  text-decoration: none;
}

.crumbs a:hover {
  color: var(--accent);
}

.crumbs__current {
  color: var(--text);
  max-width: 46ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}

.gallery__main {
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1;
  border-radius: 16px;
}

.gallery__emoji {
  font-size: clamp(5rem, 12vw, 9rem);
  filter: drop-shadow(0 10px 24px rgba(20, 16, 36, 0.16));
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 10px;
}

.gallery__thumb {
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  font-size: 1.6rem;
  cursor: pointer;
  outline: 1px solid transparent;
}

.gallery__thumb:hover {
  outline-color: var(--accent);
}

.info__title {
  margin: 0 0 10px;
  font-size: 1.5rem;
  letter-spacing: -0.01em;
}

.info__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 0.82rem;
  color: var(--muted);
  margin-bottom: 20px;
}

.rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  color: var(--text);
}

.rating svg {
  color: #f5a623;
}

.info__reviews {
  color: var(--accent);
}

.buy {
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: 14px;
  margin-bottom: 24px;
}

.buy__prices {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.buy__price {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.buy__old {
  font-size: 0.95rem;
  color: var(--muted);
  text-decoration: line-through;
}

.buy__discount {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
}

.buy__hint {
  margin: 4px 0 16px;
  font-size: 0.78rem;
  color: var(--muted);
}

.buy__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.buy__cart,
.buy__now {
  padding: 13px 22px;
  border-radius: 10px;
  border: none;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.buy__cart {
  flex: 1;
  background: var(--accent);
  color: #fff;
}

.buy__cart:hover {
  background: var(--accent-hover);
}

.buy__now {
  flex: 1;
  background: var(--accent-soft);
  color: var(--accent);
}

.buy__now:hover {
  background: #dfe7fd;
}

.delivery {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  gap: 8px;
  font-size: 0.85rem;
}

.delivery li {
  display: flex;
  gap: 8px;
}

.delivery b {
  min-width: 92px;
  color: var(--text);
}

.delivery span {
  color: var(--muted);
}

.specs__title,
.about__title {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.specs {
  margin-bottom: 24px;
}

.specs__list {
  margin: 0;
  display: grid;
  gap: 8px;
  font-size: 0.88rem;
}

.specs__list div {
  display: flex;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--border);
}

.specs__list dt {
  min-width: 132px;
  color: var(--muted);
}

.specs__list dd {
  margin: 0;
}

.about p {
  margin: 0;
  color: var(--muted);
  font-size: 0.9rem;
  max-width: 62ch;
}

@media (max-width: 860px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}
</style>
