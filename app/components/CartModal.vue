<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const store = useCartStore()
const isOpen = ref(false)

function openCart() { isOpen.value = true }
function closeCart() { isOpen.value = false }
</script>

<template>
  <div>
    <!-- Кнопка открыть корзину -->
    <button @click="openCart" class="fixed bottom-4 right-4 px-4 py-2 bg-green-600 text-white rounded">
      🛒 Корзина ({{ store.totalItems }})
    </button>

    <!-- Модалка -->
    <Teleport to="body">
      <div v-if="isOpen" class="fixed inset-0 bg-black/50 flex justify-center items-center">
        <div class="bg-white dark:bg-gray-900 p-6 rounded-lg w-[400px] shadow-lg relative">
          <button @click="closeCart" class="absolute top-2 right-2 text-gray-500">✖</button>
          <h2 class="text-xl font-bold mb-4">Ваша корзина</h2>

          <ul v-if="store.items.length > 0" class="space-y-2">
            <li v-for="item in store.items" :key="item.id" class="flex justify-between items-center">
              <span>{{ item.title }} — ${{ item.price }}</span>
              <button @click="store.removeFromCart(item.id)" class="px-2 py-1 bg-red-500 text-white rounded">✖</button>
            </li>
          </ul>

          <p v-else>Корзина пуста</p>
          <div class="mt-4 font-bold text-right">Итого: ${{ store.totalPrice }}</div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
