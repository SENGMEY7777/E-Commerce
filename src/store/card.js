import { reactive, watch } from 'vue'

export const cartState = reactive({
    items: JSON.parse(localStorage.getItem('cartItems')) || []
})

export const addToCart = (product) => {
    const existing = cartState.items.find(p => p.id === product.id)

    if (existing) {
        existing.qty++
    } else {
        cartState.items.push({ ...product, qty: 1 })
    }
}


watch(
    () => cartState.items,
    (val) => localStorage.setItem('cartItems', JSON.stringify(val)),
    { deep: true }
)
