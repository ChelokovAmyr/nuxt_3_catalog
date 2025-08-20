import { defineStore } from 'pinia'

export interface Product {
  id: number
  title: string
  price: number
  category: string
  thumbnail: string
  description: string
}

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    category: 'all' as string,
    search: '' as string,
    selected: null as Product | null
  }),
  getters: {
    categories(state): string[] {
      return ['all', ...new Set(state.products.map(p => p.category))]
    },
    filteredProducts(state): Product[] {
      let items = state.products
      if (state.category !== 'all') {
        items = items.filter(p => p.category === state.category)
      }
      if (state.search.trim()) {
        items = items.filter(p => p.title.toLowerCase().includes(state.search.toLowerCase()))
      }
      return items
    },
    total: (state) => state.products.length
  },
  actions: {
    async fetchProducts(limit = 16) {
      this.loading = true
      const { products } = await $fetch<{ products: Product[] }>(
        `https://dummyjson.com/products?limit=${limit}`
      )
      this.products = products
      this.loading = false
    },
    setCategory(cat: string) {
      this.category = cat
    },
    setSearch(text: string) {
      this.search = text
    },
    openProduct(product: Product) {
      this.selected = product
    },
    closeProduct() {
      this.selected = null
    }
  }
})
