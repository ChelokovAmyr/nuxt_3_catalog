export const useCart = () => {
  const cart = ref<any[]>(JSON.parse(localStorage.getItem('cart') || '[]'))

  // синхронизация с localStorage
  watchEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart.value))
  })

  const addToCart = (item: any) => {
    cart.value.push(item)
  }

  const removeFromCart = (id: number) => {
    cart.value = cart.value.filter(p => p.id !== id)
  }

  return { cart, addToCart, removeFromCart }
}
