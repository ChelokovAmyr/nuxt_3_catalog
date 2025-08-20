<template>
  <div>
    <header class="p-4 flex justify-between bg-gray-200 dark:bg-gray-700">
      <NuxtLink to="/">Каталог</NuxtLink>
      <NuxtLink to="/cart">Корзина</NuxtLink>
      <button @click="toggleTheme">🌓</button>
    </header>
    <main class="p-4">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">
const { $theme } = useNuxtApp()
const toggleTheme = () => {
  $theme.value = $theme.value === 'light' ? 'dark' : 'light'
}
</script>
