<template>
    <div v-if="show" class="cart-dropdown">

        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center p-2 border-bottom">
            <h6 class="mb-0">Cart Items</h6>
            <button class="btn btn-sm" @click="$emit('close')">x</button>
        </div>

        <!-- Empty -->
        <div v-if="cartState.items.length === 0" class="p-3 text-muted">
            Cart is empty
        </div>
        <div v-else>
            <div v-for="item in cartState.items" :key="item.id" class="cart-item p-2">
                <div class="d-flex gap-3 align-items-center">
                    <img :src="item.image" width="80" height="80" style="object-fit: cover; border-radius: 6px;" />
                    <div class="flex-grow-1">
                        <p class="mb-0 fw-bold">{{ item.title }}</p>

                        <small class="text-muted fixed">
                            ${{ item.price.toFixed(2) }}
                        </small>
                        <div class="d-flex justify-between align-items-center gap-5">
                            <div class="qty-wrapper d-flex align-items-center mt-2">

                                <!-- minus -->
                                <button class="qty-btn" @click="decreaseQty(item)" :disabled="item.qty <= 1"
                                    aria-label="Decrease quantity">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                                        viewBox="0 0 16 16">
                                        <path d="M3.5 8a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.5-.5z" />
                                    </svg>
                                </button>

                                <!-- quantity -->
                                <span class="qty-value">{{ item.qty }}</span>

                                <!-- plus -->
                                <button class="qty-btn" @click="increaseQty(item)" aria-label="Increase quantity">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor"
                                        viewBox="0 0 16 16">
                                        <path
                                            d="M8 4a.5.5 0 0 1 .5.5V7.5H11a.5.5 0 0 1 0 1H8.5V11a.5.5 0 0 1-1 0V8.5H5a.5.5 0 0 1 0-1h2.5V4.5A.5.5 0 0 1 8 4z" />
                                    </svg>
                                </button>
                            </div>
                            <div class="delete-item" @click="removeItem(item.id)" style="cursor: pointer;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                    class="bi bi-trash3 text-danger" viewBox="0 0 16 16">
                                    <path
                                        d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <!-- subtotal -->
                    <div class="fw-bold price-item">
                        ${{ (item.price * item.qty).toFixed(2) }}
                    </div>

                </div>
            </div>

            <!-- TOTAL -->
            <div class="p-2 border-top d-flex justify-content-between fw-bold">
                <span>Total:</span>
                <span>${{ totalPrice.toFixed(2) }}</span>
            </div>

            <div class="p-2">
                <ButtonComponent
                    :loading="isProcessing"
                    class="btn btn-confirm w-100"
                    @click="confirmOrder"
                    :disabled="cartState.items.length === 0"
                >
                    Confirm Order
                </ButtonComponent>
            </div>

        </div>

    </div>

    <ToastMessage class="taostmessage"
        ref="toastRef"
        :message="toastMessage"
        :variant="toastVariant"
    />
</template>

<script setup>
import { ref, computed } from 'vue'
import { cartState } from '@/store/card'
import ButtonComponent from '../layout/ButtonComponent.vue'
import ToastMessage from '@/components/common/ToastMessage.vue'

defineProps({
    show: Boolean
})

const emit = defineEmits(['close'])

const isProcessing = ref(false)


const toastRef = ref(null)
const toastMessage = ref('')
const toastVariant = ref('success')

const showToast = (message, variant = 'success') => {
    toastMessage.value = message
    toastVariant.value = variant
    // Wait a tick so Vue updates the props before showing
    setTimeout(() => {
        toastRef.value?.show()
    }, 50)
}

const increaseQty = (item) => {
    item.qty++
}

const decreaseQty = (item) => {
    if (item.qty > 1) {
        item.qty--
    }
}

const removeItem = (id) => {
    cartState.items = cartState.items.filter(item => item.id !== id)
}

const totalPrice = computed(() => {
    return cartState.items.reduce((sum, item) => {
        return sum + item.price * item.qty
    }, 0)
})

const confirmOrder = async () => {
    if (cartState.items.length === 0) return

    isProcessing.value = true

    try {
        await new Promise(resolve => setTimeout(resolve, 1500))

        const total = totalPrice.value.toFixed(2)
        cartState.items = []
        isProcessing.value = false
        emit('close')

        showToast(`Order confirmed! Total: $${total}`, 'success')

    } catch (error) {
        isProcessing.value = false
        showToast('Something went wrong. Please try again.', 'danger')
    }
}
</script>

<style scoped>

.taostmessage {
    position: fixed;
    top: 700px !important;
    z-index: 9999;
}

.delete-item {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    transition: transform 0.2s ease;
}

.delete-item:hover {
    transform: scale(1.1);
    color: #dc3545;
}

.qty-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
.price-item {
    margin-left: -80px;
}

.delete-item {
    margin-left: 155px;
}

.qty-wrapper {
    background: #f7f7f7;
    border-radius: 999px;
    padding: 2px;
    width: fit-content;
    border: 1px solid #ddd;
}

.qty-btn {
    width: 30px;
    height: 30px;
    border: none;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.qty-btn:hover {
    background: #000;
    color: white;
    transform: scale(1.1);
}

.qty-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
}

.qty-value {
    min-width: 32px;
    text-align: center;
    font-weight: 600;
    font-size: 14px;
}

.cart-dropdown {
    position: absolute;
    right: 0;
    top: 45px;
    width: 440px;
    background: white;
    border: 1px solid #ddd;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    z-index: 9999;
    padding: 10px;
}

.cart-item {
    border-bottom: 1px solid #f1f1f1;
}

.btn-confirm {
    background: #000;
    color: #fff;
    font-weight: bold;
    border-radius: 8px;
    padding: 10px;
    transition: 0.3s;
}

.btn-confirm:hover {
    color: white;
    background: #333;
}
</style>