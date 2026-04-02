# Product Inventory Dashboard

A SPA for managing products and stock levels, built with VueJS and Pinia for state management.

## Setup & Run

```bash
# Install dependencies
npm install

# Start server
npm run dev

```
## Project Architecture
```
src/
    main.js                    # App entry point, creates Vue app + Pinia
    App.vue                    # Root component, layout + lifecycle
    assets/
        main.css               # Global styles + CSS variables
    components/
        Filters.vue            # Search, category dropdown, stock toggle, sort
        ProductForm.vue        # Add-product form with validation
        ProductTable.vue       # Product table with inline stock editing
    stores/
        productStore.js        # Pinia store (state, getters, actions)
```
## Design Decisions

### State Management (Pinia)

The brain of the application lives in the store file. The components consume the state with the `storeToRefs()` and this calls actions for either mutations or rendering data with the use of getters, state and actions. This allows the app to be faster easier to maintain.

### Stock Editing

For editing stock directly in the table, editingId holds the value of the current row that was clicked and then editStock holds the value. Then the value is submitted after blur or key down enter and ESC to cancel.

### Local Storage 

Every changes that happens, it's subscribed to the storage and saves the products with their details. When the app first loads, it first checks for the localstorage and if empty, it uses the mock data.

### Validation

This happens in the `ProductForm` component before calling the store's `addProduct` action. The store also has a guard check as a safety net. Errors are displayed inline below each field.

## Features

- Add, remove, and update products
- Search by name (case-insensitive)
- Filter by category and in-stock status
- Sort by price (ascending/descending/none)
- Inline stock editing (by clicking the cell)
- Loading and empty state handling
- Data stored in localStorage
- Reset to default data
