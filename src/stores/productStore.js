import { defineStore } from 'pinia'

// Mock Data
const MOCK_PRODUCTS = [
  { id: 1, name: 'Mouse', category: 'Electronics', price: 29, stock: 150 },
  { id: 2, name: 'Keyboard', category: 'Electronics', price: 89, stock: 75 },
  { id: 3, name: 'HDMI Cable', category: 'Electronics', price: 45, stock: 3 },
  { id: 4, name: 'Lamp', category: 'Office', price: 34, stock: 40 },
  { id: 5, name: 'Mouse Pad', category: 'Office', price: 49, stock: 0 },
  { id: 6, name: 'Notebook', category: 'Stationery', price: 12, stock: 200 },
  { id: 7, name: 'Pencil', category: 'Stationery', price: 8, stock: 2 },
  { id: 8, name: 'Monitor', category: 'Electronics', price: 230, stock: 25 },
  { id: 9, name: 'Camera', category: 'Electronics', price: 69, stock: 0 },
  { id: 10, name: 'Sticky Notes', category: 'Stationery', price: 4, stock: 500 },
]

const fetchMockProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_PRODUCTS), 1500)
  })
}

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem('product-inventory-store')
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

const saveToStorage = (state) => {
  try {
    localStorage.setItem('product-inventory-store', JSON.stringify({
      products: state.products,
      nextId: state.nextId,
    }))
  } catch {
    alert('Failed to save data.')
  }
}

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],        
    nextId: 11,             
    isLoading: false,    
    loadError: null,     
    searchQuery: '',
    categoryFilter: '',      
    inStockOnly: false,
    sortDirection: 'none',   
  }),

  getters: {
    categories(state) {
      const categories = state.products.map((p) => p.category)
      return [...new Set(categories)].sort()
    },

    filteredProducts(state) {
      let result = state.products

      if (state.searchQuery.trim()) {
        const query = state.searchQuery.trim().toLowerCase()
        result = result.filter((cur) => cur.name.toLowerCase().includes(query))
      }

      if (state.categoryFilter) {
        result = result.filter((cur) => cur.category === state.categoryFilter)
      }

      if (state.inStockOnly) {
        result = result.filter((cur) => cur.stock > 0)
      }

      if (state.sortDirection === 'asc') {
        result = result.slice().sort((a, b) => a.price - b.price)
      } else if (state.sortDirection === 'desc') {
        result = result.slice().sort((a, b) => b.price - a.price)
      }

      return result
    },

    totalProducts(state) {
      return state.products.length
    },

    outOfStockCount(state) {
      return state.products.filter((p) => p.stock === 0).length
    },

    lowStockCount(state) {
      return state.products.filter((p) => p.stock > 0 && p.stock <= 5).length
    },
  },

  actions: {
    async loadProducts() {
      const saved = loadFromStorage()
      if (saved && saved.products?.length) {
        this.products = saved.products
        this.nextId = saved.nextId || this.products.length + 1
        return
      }

      this.isLoading = true
      this.loadError = null

      try {
        const data = await fetchMockProducts()
        this.products = data
        this.nextId = data.length + 1
      } catch (err) {
        this.loadError = 'Failed to load products. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    addProduct({ name, category, price, stock }) {
      if (!name || price <= 0 || stock < 0) return;

      this.products.push({
        id: this.nextId++,
        name: name.trim(),
        category: category.trim(),
        price: Number(price),
        stock: Number(stock),
      })
    },

    updateStock(productId, newStock) {
      const product = this.products.find((p) => p.id === productId)
      if (product && newStock >= 0) {
        product.stock = Number(newStock)
      }
    },

    removeProduct(productId) {
      const index = this.products.findIndex((p) => p.id === productId)
      if (index !== -1) {
        this.products.splice(index, 1)
      }
    },

    async resetToDefaults() {
      localStorage.removeItem('product-inventory-store')
      this.products = []
      this.isLoading = true
      try {
        const data = await fetchMockProducts()
        this.products = data
        this.nextId = data.length + 1
      } catch (err) {
        this.loadError = 'Failed to reset products.'
      } finally {
        this.isLoading = false
      }
    },

    setSearchQuery(query) {
      this.searchQuery = query
    },

    setCategoryFilter(category) {
      this.categoryFilter = category
    },

    setInStockOnly(value) {
      this.inStockOnly = value
    },

    toggleSortDirection() {
      const cycle = { none: 'asc', asc: 'desc', desc: 'none' }
      this.sortDirection = cycle[this.sortDirection]
    },

    setupPersistence() {
      this.$subscribe(
        (_mutation, state) => {
          saveToStorage(state)
        },
        { detached: true }
      )
    },
  },
})
