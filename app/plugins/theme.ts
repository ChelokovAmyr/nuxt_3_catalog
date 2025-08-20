export default defineNuxtPlugin(() => {
  const theme = useCookie<'light' | 'dark'>('theme', { default: () => 'light' })

  if (process.client) {
    watch(theme, (newTheme) => {
      document.documentElement.classList.toggle('dark', newTheme === 'dark')
    }, { immediate: true })
  }

  return { provide: { theme } }
})
