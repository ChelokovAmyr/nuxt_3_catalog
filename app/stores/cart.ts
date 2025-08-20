import { defineStore } from 'pinia'
import type { Product } from './products'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as Product[]
  }),
  getters: {
    totalItems: (state) => state.items.length,
    totalPrice: (state) => state.items.reduce((sum, p) => sum + p.price, 0)
  },
  actions: {
    addToCart(product: Product) {
      const exists = this.items.find(p => p.id === product.id)
      if (!exists) this.items.push(product)
    },
    removeFromCart(id: number) {
      this.items = this.items.filter(p => p.id !== id)
    },
    clearCart() {
      this.items = []
    }
  }
})
