<script setup lang="ts">
import { defineEmits, defineProps } from 'vue'

const props = defineProps<{
  priceMin: number
  priceMax: number
  selectedBrands: string[]
  selectedColors: string[]
}>()

const emits = defineEmits<{
  apply: []
  reset: []
}>()
</script>

<template>
  <aside class="filters-panel" role="region" aria-label="Фильтры товаров">
    <div class="filters__section">
      <h3 class="filters__title">Цена</h3>
      <p class="filters__range">
        <span class="filters__value min">{{ priceMin }} ₽</span>
        <input
          type="range"
          min="0"
          max="10000"
          :value="priceMin"
          @input="$emit('apply')"
        />
        <span class="filters__value max">{{ priceMax }} ₽</span>
      </p>
    </div>

    <div class="filters__section">
      <h3 class="filters__title">Бренды</h3>
      <div class="filters__brands">
        <label
          v-for="brand in [1, 2, 3, 4]"
          :key="brand"
          class="filters__brand-label"
        >
          <input
            type="checkbox"
            :checked="selectedBrands.includes(String(brand))"
            @change="$emit('apply')"
          />
          <span>Бренд {{ brand }}</span>
        </label>
      </div>
    </div>

    <div class="filters__section">
      <h3 class="filters__title">Цвет</h3>
      <div class="filters__colors">
        <label
          v-for="color in [1, 2, 3, 4]"
          :key="color"
          class="filters__color-label"
        >
          <input
            type="checkbox"
            :checked="selectedColors.includes(String(color))"
            @change="$emit('apply')"
          />
          <span class="filters__color-square"
                :style="{ backgroundColor: '#' + (color * 66 + 33).toString(16).padStart(6, '0') }"
          ></span>
          <span>Цвет {{ color }}</span>
        </label>
      </div>
    </div>

    <div class="filters__actions">
      <button class="filters__button--apply" @click="emits('apply')">Применить</button>
      <button class="filters__button--reset" @click="emits('reset')">Сбросить</button>
    </div>
  </aside>
</template>

<style scoped>
.filters-panel {
  width: 280px;
  flex-shrink: 0;
}

.filters__section {
  margin-bottom: 24px;
}

.filters__section:last-child {
  margin-bottom: 0;
}

.filters__title {
  margin: 0 0 12px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.filters__range {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  font-size: 0.75rem;
  color: var(--muted);
}

.filters__brands,
.filters__colors {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filters__brand-label,
.filters__color-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--muted);
  cursor: pointer;
  user-select: none;
}

.filters__brand-label input,
.filters__color-label input {
  margin: 0;
  cursor: pointer;
}

.filters__color-square {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 1px solid var(--border);
  border-radius: 4px;
}

.filters__actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.filters__button--apply,
.filters__button--reset {
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.filters__button--apply {
  background: var(--accent);
  color: #fff;
}

.filters__button--apply:hover {
  opacity: 0.9;
}

.filters__button--reset {
  background: var(--field);
  color: var(--text);
}

.filters__button--reset:hover {
  opacity: 0.8;
}
</style>