<script setup lang="ts">
import { ref } from 'vue'
import type { CategoryId } from '../types/product'
import CatalogMenu from './CatalogMenu.vue'

const props = defineProps<{
  query: string
  activeCategory: CategoryId | 'all'
  cartCount: number
}>()

const emit = defineEmits<{
  'update:query': [value: string]
  'select-category': [id: CategoryId | 'all']
  'search': []
  'open-cart': []
}>()

const menuOpen = ref(false)

function selectCategory(id: CategoryId | 'all') {
  emit('select-category', id)
  menuOpen.value = false
}

function submitSearch() {
  // В каталоге поиск фильтрует на лету; на странице товара — ведёт в каталог.
  emit('search')
}
</script>

<template>
  <header class="header">
    <div class="header__accent"></div>
    <div class="header__top">
      <div class="header__inner container">
        <a class="logo" href="/">Example<span>Store</span></a>

        <div class="header__catalog">
          <button
            type="button"
            class="catalog-button"
            :class="{ 'is-open': menuOpen }"
            @click="menuOpen = !menuOpen"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            Каталог
          </button>

          <CatalogMenu
            v-if="menuOpen"
            :active="props.activeCategory"
            @select="selectCategory"
            @close="menuOpen = false"
          />
        </div>

        <form class="search" role="search" @submit.prevent="submitSearch">
          <input
            class="search__input"
            type="search"
            placeholder="Искать товары на ExampleStore"
            :value="props.query"
            @input="emit('update:query', ($event.target as HTMLInputElement).value)"
          />
          <button class="search__button" type="submit" aria-label="Найти">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="2.2" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
            </svg>
          </button>
        </form>

        <nav class="header__actions">
          <button type="button" class="action">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 20s-7-4.35-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.65 12 20 12 20z"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linejoin="round"
              />
            </svg>
            <span class="action__label">Избранное</span>
          </button>

          <button type="button" class="action">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.7" />
              <path
                d="M5 20c0-3.4 3.1-5.6 7-5.6s7 2.2 7 5.6"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
              />
            </svg>
            <span class="action__label">Войти</span>
          </button>

          <button type="button" class="action" @click="emit('open-cart')">
            <span class="action__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 4h2.4l1.2 9.3a2 2 0 0 0 2 1.7h7.7a2 2 0 0 0 2-1.6L20 7H6.2"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx="10" cy="19" r="1.4" fill="currentColor" />
                <circle cx="17" cy="19" r="1.4" fill="currentColor" />
              </svg>
              <span v-if="cartCount" class="action__badge">{{ cartCount }}</span>
            </span>
            <span class="action__label">Корзина</span>
          </button>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.header__top {
  padding: 10px 0;
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
}

@media (max-width: 900px) {
  .header__inner {
    gap: 10px;
  }
}

@media (max-width: 640px) {
  .header__inner {
    flex-wrap: wrap;
    row-gap: 8px;
  }

  .logo {
    margin-right: auto;
  }

  .header__catalog {
    order: 1;
  }

  .header__actions {
    order: 2;
  }

  .search {
    order: 3;
    flex-basis: 100%;
  }
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  flex: none;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--accent);
  text-decoration: none;
}

.logo span {
  color: var(--text);
}

.header__catalog {
  position: relative;
  flex: none;
}

.catalog-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border: none;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.catalog-button:hover,
.catalog-button.is-open {
  background: var(--accent-hover);
}

.search {
  flex: 1;
  display: flex;
  align-items: stretch;
  height: 46px;
  padding-left: 16px;
  background: var(--field);
  border: 1px solid transparent;
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.search:focus-within {
  background: var(--surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.search__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  outline: none;
}

.search__input::placeholder {
  color: var(--muted);
}

.search__input::-webkit-search-cancel-button {
  display: none;
}

.search__button {
  display: grid;
  place-items: center;
  flex: none;
  width: 60px;
  height: 100%;
  border: none;
  border-radius: 0;
  background: var(--accent);
  color: #fff;
  cursor: pointer;
  transition: background 0.15s ease;
}

.search__button:hover {
  background: var(--accent-hover);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.action {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 10px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--text);
  font: inherit;
  cursor: pointer;
}

.action:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.action__label {
  font-size: 0.7rem;
  font-weight: 500;
  line-height: 1;
}

.action__icon {
  position: relative;
  display: inline-flex;
}

.action__badge {
  position: absolute;
  top: -6px;
  right: -8px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  display: grid;
  place-items: center;
}

@media (max-width: 900px) {
  .header__inner {
    gap: 10px;
  }

  .action {
    padding: 6px;
  }

  .action__label {
    display: none;
  }

  .catalog-button {
    padding: 9px 12px;
  }
}

@media (max-width: 640px) {
  .header__inner {
    flex-wrap: wrap;
    row-gap: 8px;
  }

  .logo {
    margin-right: auto;
  }

  .header__catalog {
    order: 1;
  }

  .header__actions {
    order: 2;
  }

  .search {
    order: 3;
    flex-basis: 100%;
  }
}

</style>
