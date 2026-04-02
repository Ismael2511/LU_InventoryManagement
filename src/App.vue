<script setup>
import { onMounted } from 'vue'
import { useProductStore } from './stores/productStore'
import Filters from './components/Filters.vue'
import ProductForm from './components/ProductForm.vue'
import ProductTable from './components/ProductTable.vue'

const store = useProductStore()

onMounted(() => {
  store.setupPersistence()
  store.loadProducts()
})
</script>

<template>
  <h1>Product Inventory Dashboard</h1>
    <button class="btn-reset mb-10" @click="store.resetToDefaults()">
      Reset Data
    </button>

  <ProductForm />
  <Filters />
  <ProductTable />
</template>