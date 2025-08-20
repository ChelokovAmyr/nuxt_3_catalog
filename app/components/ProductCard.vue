<script setup lang="ts">
import type { Product } from '~/stores/products'
import { useProductStore } from '~/stores/products'

const props = defineProps<{ product: Product }>()
const store = useProductStore()

function openDetails() {
  store.openProduct(props.product)
}
</script>

<template>
  <div
    class="border rounded-xl p-4 flex flex-col items-center shadow hover:shadow-lg transition cursor-pointer"
    @click="openDetails"
  >
    <img :src="product.thumbnail" class="w-24 h-24 object-cover mb-2 rounded" />
    <h2 class="font-semibold text-center mb-2">{{ product.title }}</h2>
    <p class="text-gray-600 text-sm">{{ product.category }}</p>
    <p class="mt-2 font-bold text-lg">${{ product.price }}</p>
  </div>
</template>
