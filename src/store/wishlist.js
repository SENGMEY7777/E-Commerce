import { reactive } from 'vue'

export const wishlistState = reactive({
    items: []
})

export const toggleWishlist = (product) => {
    const idx = wishlistState.items.findIndex(i => i.id === product.id)
    if (idx === -1) {
        wishlistState.items.push({ ...product })
    } else {
        wishlistState.items.splice(idx, 1)
    }
}

export const isWishlisted = (productId) => {
    return wishlistState.items.some(i => i.id === productId)
}

export const removeFromWishlist = (productId) => {
    wishlistState.items = wishlistState.items.filter(i => i.id !== productId)
}