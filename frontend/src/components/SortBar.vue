<script setup lang="ts">
import type { SortKey } from '../types/product'
import { sortOptions } from '../data/catalog'

defineProps<{ sort: SortKey; count: number }>()

const emit = defineEmits<{ 'update:sort': [value: SortKey] }>()
</script>

<template>
  <div class="sortbar">
    <p class="sortbar__count">
      Найдено <b>{{ count }}</b> {{ count === 1 ? 'товар' : 'товаров' }}
    </p>

    <div class="sortbar__options">
      <span class="sortbar__label">Сортировать:</span>
      <button
        v-for="option in sortOptions"
        :key="option.key"
        type="button"
        class="sortbar__option"
        :class="{ 'is-active': sort === option.key }"
        @click="emit('update:sort', option.key)"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.sortbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 0;
}

.sortbar__count {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--muted);
}

.sortbar__count b {
  color: var(--text);
}

.sortbar__options {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.sortbar__label {
  font-size: 0.85rem;
  color: var(--muted);
  margin-right: 4px;
}

.sortbar__option {
  padding: 6px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.sortbar__option:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.sortbar__option.is-active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}
</style>
