<script setup lang="ts">
import { useProductStore } from '~/stores/products'
import { useRoute, useRouter } from 'vue-router'

const store = useProductStore()
const route = useRoute()
const router = useRouter()

function changeCategory(cat: string) {
  router.push({ query: { ...route.query, category: cat } })
}

// Watch: синхронизируем query → store
watch(() => route.query.category, (newCat) => {
  if (typeof newCat === 'string') {
    store.setCategory(newCat)
  }
}, { immediate: true })

// Watch: сохраняем выбранную категорию в localStorage
watch(() => store.category, (cat) => {
  localStorage.setItem('category', cat)
})

// WatchEffect: лог текущих фильтров
watchEffect(() => {
  console.log(`🔍 search="${store.search}", category="${store.category}" → найдено ${store.filteredProducts.length}`)
})
</script>

<template>
  <div class="flex gap-4 mb-4">
    <input
      type="text"
      placeholder="Поиск..."
      class="border px-3 py-2 rounded w-1/3"
      v-model="store.search"
    />
    <select
      class="border px-3 py-2 rounded"
      :value="store.category"
      @change="changeCategory(($event.target as HTMLSelectElement).value)"
    >
      <option v-for="cat in store.categories" :key="cat" :value="cat">{{ cat }}</option>
    </select>
  </div>
</template>
