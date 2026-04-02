<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../stores/productStore'

const store = useProductStore()

const { filteredProducts, isLoading, loadError } = storeToRefs(store)

const editingId = ref(null)   
const editStock = ref(0)      
const stockInput = ref(null)  

 const triggerTableEdit = async (product) => {
  editingId.value = product.id
  editStock.value = product.stock
}

const handleEdit = (productId) => {
  const val = Number(editStock.value)
  if (!isNaN(val) && val >= 0) {
    store.updateStock(productId, val)
  }
  editingId.value = null
}

const cancelEdit = () => { editingId.value = null }

const formatPrice = (price) => `$${Number(price).toFixed(2)}` 

const confirmRemove = (product) => store.removeProduct(product.id)

</script>

<template>
  <div v-if="isLoading" class="loading">
    <div class="loading-spinner"></div>
    <p class="mt-8">Loading products...</p>
  </div>

  <div v-else-if="loadError" class="card text-center">
    <p class="error-text">{{ loadError }}</p>
    <button class="btn-primary mt-8" @click="store.resetToDefaults()">
      Retry
    </button>
  </div>

  <div
    v-else-if="filteredProducts.length === 0 && store.products.length === 0"
    class="card text-center"
  >
    <p class="text-muted">No products yet. Add one above!</p>
  </div>

  <div v-else class="card table-wrapper">
    <table v-if="filteredProducts.length > 0">
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="product in filteredProducts"
          :key="product.id"
        >
          <td>{{ product.name }}</td>
          <td>
            <span class="category-badge">{{ product.category }}</span>
          </td>
          <td>{{ formatPrice(product.price) }}</td>

          <td class="stock-cell" @click="triggerTableEdit(product)">
            <template v-if="editingId === product.id">
              <input
                ref="stockInput"
                v-model.number="editStock"
                type="number"
                min="0"
                class="stock-input"
                @blur="handleEdit(product.id)"
                @keyup.enter="handleEdit(product.id)"
                @keyup.escape="cancelEdit"
              />
            </template>
            <template v-else>
              <span class="stock-value">
                {{ product.stock }}
              </span>
            </template>
          </td>
          <td>
            <button class="btn-danger" @click="confirmRemove(product)">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else class="text-muted text-center">
      No products match your filters.
    </p>
  </div>
</template>

