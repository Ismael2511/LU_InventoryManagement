<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../stores/productStore'

const store = useProductStore()

const { searchQuery, categoryFilter, inStockOnly, sortDirection, categories } =
  storeToRefs(store)

const sortLabel = computed(() => {
  const labels = { none: 'Sort by Price', asc: 'Price ↑', desc: 'Price ↓' }
  return labels[sortDirection.value]
})
</script>

<template>
  <div class="card filters">
    <div class="filters-row">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search by name..."
        class="filter-input"
      />

      <select v-model="categoryFilter" class="filter-select">
        <option value="">All Categories</option>
        <option v-for="cur in categories" :key="cur" :value="cur">
          {{ cur }}
        </option>
      </select>

      <label class="filter-checkbox">
        <input
          type="checkbox"
          :checked="inStockOnly"
          @change="store.setInStockOnly($event.target.checked)"
        />
        In stock only
      </label>

      <button class="btn-primary" @click="store.toggleSortDirection()">
        {{ sortLabel }}
      </button>
    </div>
  </div>
</template>

<style scoped>  
  .filters-row {
    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    align-items: flex-start;
  }
</style>