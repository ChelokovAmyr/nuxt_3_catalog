export const useProducts = () => {
  const products = ref<any[]>([])
  const loading = ref(false)

  const fetchProducts = async (query: { search?: string; page?: number }) => {
    loading.value = true
    const skip = ((query.page || 1) - 1) * 10
    const data = await $fetch('https://dummyjson.com/products', {
      params: { limit: 10, skip, q: query.search }
    })
    products.value = data.products
    loading.value = false
  }

  return { products, fetchProducts, loading }
}
