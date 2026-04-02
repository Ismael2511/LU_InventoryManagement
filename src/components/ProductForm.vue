<script setup>
import { ref } from 'vue'
import { useProductStore } from '../stores/productStore'

const store = useProductStore()

const name = ref('')
const category = ref('')
const price = ref('')
const stock = ref(0)

const errors = ref({})

const isFormVisible = ref(false)

function validate() {
  const error = {}

  if (!name.value.trim()) {
    error.name = 'Product name is required.'
  }

  if (!category.value.trim()) {
    error.category = 'Category is required.'
  }

  const priceNum = Number(price.value)
  if (!price.value || isNaN(priceNum) || priceNum <= 0) {
    error.price = 'Price must be greater than 0.'
  }

  const stockNum = Number(stock.value)
  if (stock.value === '' || isNaN(stockNum) || stockNum < 0) {
    error.stock = 'Stock must be 0 or more.'
  }

  errors.value = error
  return Object.keys(error).length === 0
}

function handleSubmit() {
  if (!validate()) return

  store.addProduct({
    name: name.value,
    category: category.value,
    price: Number(price.value),
    stock: Number(stock.value),
  })

  name.value = ''
  category.value = ''
  price.value = ''
  stock.value = 0
  errors.value = {}
  isFormVisible.value = false
}
</script>

<template>
  <div class="card">
    <button
      v-if="!isFormVisible"
      class="btn-primary"
      @click="isFormVisible = true"
    >
      + Add Product
    </button>

    <div v-else>
      <h4>Add New Product</h4>

      <form @submit.prevent="handleSubmit" class="product-form">
        <div class="form-group">
          <label for="name">Name</label>
          <input
            id="name"
            v-model="name"
            type="text"
            placeholder="e.g. Wireless Headphones"
          />
          <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
          <div class="form-group">
          <label for="category">Category</label>
          <input
            id="category"
            v-model="category"
            type="text"
            placeholder="e.g. Electronics"
          />
          <span v-if="errors.category" class="error-text">{{ errors.category }}</span>
        </div>
        </div>

        

        <div class="form-group">
          <label for="price">Price ($)</label>
          <input
            id="price"
            v-model="price"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
          />
          <span v-if="errors.price" class="error-text">{{ errors.price }}</span>

          <div class="form-group">
            <label for="stock">Stock</label>
            <input
              id="stock"
              v-model.number="stock"
              type="number"
              min="0"
              step="1"
            />
            <span v-if="errors.stock" class="error-text">{{ errors.stock }}</span>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn-primary">Add Product</button>
          <button
            type="button"
            @click="isFormVisible = false; errors = {}"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>


<style scoped>
.form-title {
  font-size: 1rem;
  margin-bottom: 12px;
}

.product-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-group label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
}
</style>
