<script setup lang="ts">
import type { CategoryId } from '../types/product'
import { categories, products, productsInCategory } from '../data/catalog'

defineProps<{ active: CategoryId | 'all' }>()

const emit = defineEmits<{
  select: [id: CategoryId | 'all']
  close: []
}>()
</script>

<template>
  <div class="catalog">
    <div class="catalog__backdrop" @click="emit('close')" />

    <nav class="catalog__panel">
      <button
        type="button"
        class="catalog__item catalog__item--all"
        :class="{ 'is-active': active === 'all' }"
        @click="emit('select', 'all')"
      >
        Все товары
        <span class="catalog__count">        {{ products.length }}</span>
      </button>

      <button
        v-for="category in categories"
        :key="category.id"
        type="button"
        class="catalog__item"
        :class="{ 'is-active': active === category.id }"
        @click="emit('select', category.id)"
      >
        <span class="catalog__emoji" aria-hidden="true">{{ category.emoji }}</span>
        {{ category.title }}
        <span class="catalog__count">{{ productsInCategory(category.id).length }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.catalog {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 40;
}

.catalog__backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
}

.catalog__panel {
  width: 320px;
  padding: 8px;
  margin-top: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: 0 18px 44px rgba(20, 16, 36, 0.16);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.catalog__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.9rem;
  text-align: left;
  cursor: pointer;
}

.catalog__item:hover {
  background: var(--accent-soft);
}

.catalog__item.is-active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}

.catalog__item--all {
  justify-content: space-between;
}

.catalog__emoji {
  font-size: 1rem;
}

.catalog__count {
  margin-left: auto;
  font-size: 0.78rem;
  color: var(--muted);
}
</style>
