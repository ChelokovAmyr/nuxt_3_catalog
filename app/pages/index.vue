<script setup lang="ts">
import { useProductStore } from '~/stores/products'

const store = useProductStore()

onMounted(() => {
  store.fetchProducts()
})

const foundCount = computed(() => store.filteredProducts.length)
</script>

<template>
  <div class="p-6 max-w-6xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">🛍️ Каталог товаров</h1>

    <Filters />

    <p class="mb-4">📦 Найдено: {{ foundCount }} из {{ store.total }}</p>

    <div v-if="store.loading">Загрузка...</div>
    <div v-else class="grid grid-cols-4 gap-4">
      <ProductCard v-for="p in store.filteredProducts" :key="p.id" :product="p" />
    </div>

    <ProductModal />
  </div>
</template>
