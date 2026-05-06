<template>
    <div v-if="show" class="wishlist-dropdown">

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center p-2 border-bottom">
            <h6 class="mb-0 d-flex align-items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#e63950" viewBox="0 0 16 16">
                    <path fill-rule="evenodd"
                        d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z" />
                </svg>
                Wishlist
            </h6>
            <button class="btn btn-sm" @click="$emit('close')">x</button>
        </div>

        <!-- Empty state -->
        <div v-if="wishlistState.items.length === 0" class="empty-wishlist p-4 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#ddd" viewBox="0 0 16 16">
                <path
                    d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
            </svg>
            <p class="text-muted mt-2 mb-0" style="font-size:14px;">Your wishlist is empty</p>
        </div>

        <!-- Items list -->
        <div v-else>
            <div v-for="item in wishlistState.items" :key="item.id" class="wishlist-item p-2">
                <div class="d-flex gap-3 align-items-center">
                    <img :src="item.image" width="72" height="72"
                        style="object-fit:cover; border-radius:8px; flex-shrink:0;" />

                    <div class="flex-grow-1 overflow-hidden">
                        <p class="mb-0 fw-bold text-truncate" style="font-size:14px;">{{ item.title }}</p>
                        <small class="text-muted">{{ item.brand }}</small>
                        <div class="fw-bold mt-1" style="font-size:14px;">${{ item.price.toFixed(2) }}</div>
                    </div>

                    <div class="d-flex flex-column gap-2 align-items-center ms-1">
                        <!-- Move to cart -->
                        <button class="icon-action cart-action" @click="moveToCart(item)" title="Add to cart">
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor"
                                viewBox="0 0 16 16">
                                <path
                                    d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                                <path
                                    d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                            </svg>
                        </button>
                        <!-- Remove -->
                        <button class="icon-action remove-action" @click="removeFromWishlist(item.id)" title="Remove">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                                viewBox="0 0 16 16">
                                <path
                                    d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Footer: clear all -->
            <div class="p-2 border-top">
                <button class="btn w-100 btn-clear-all" @click="clearAll">
                    Clear Wishlist
                </button>
            </div>
        </div>

    </div>
</template>

<script setup>
import { wishlistState, removeFromWishlist } from '@/store/wishlist'
import { addToCart } from '@/store/card'

defineProps({ show: Boolean })
const emit = defineEmits(['close'])

const moveToCart = (item) => {
    addToCart(item)
    removeFromWishlist(item.id)
}

const clearAll = () => {
    wishlistState.items = []
}
</script>

<style scoped>
.wishlist-dropdown {
    position: absolute;
    right: 0;
    top: 45px;
    width: 360px;
    background: white;
    border: 1px solid #ddd;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    z-index: 9999;
    padding: 6px;
    max-height: 480px;
    overflow-y: auto;
}

.wishlist-item {
    border-bottom: 1px solid #f5f5f5;
    transition: background 0.15s;
}

.wishlist-item:hover {
    background: #fafafa;
    border-radius: 8px;
}

.empty-wishlist {
    color: #bbb;
}

/* Icon action buttons */
.icon-action {
    width: 30px;
    height: 30px;
    border: 1px solid #eee;
    border-radius: 50%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    flex-shrink: 0;
}

.cart-action {
    color: #333;
}

.cart-action:hover {
    background: #000;
    color: #fff;
    border-color: #000;
}

.remove-action {
    color: #ccc;
}

.remove-action:hover {
    background: #fff0f3;
    color: #e63950;
    border-color: #ffc0cb;
}

/* Clear all button */
.btn-clear-all {
    font-size: 13px;
    font-weight: 500;
    color: #999;
    border: 1px solid #eee;
    border-radius: 8px;
    padding: 8px;
    transition: all 0.2s;
    background: transparent;
}

.btn-clear-all:hover {
    background: #fff0f3;
    color: #e63950;
    border-color: #ffc0cb;
}
</style>