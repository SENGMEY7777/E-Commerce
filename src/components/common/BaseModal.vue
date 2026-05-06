<template>
    <div class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-box">
            <!-- Header -->
            <div class="modal-header">
                <h3 class="modal-title">Receipt Details</h3>
                <button class="close-btn" @click="$emit('close')" aria-label="Close modal">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <!-- Content Section -->
            <div class="modal-content">
                <div class="receipt-info">
                    <div class="product-header">
                        <h4 class="product-title">{{ title }}</h4>
                        <span class="status-badge">Pending</span>
                    </div>

                    <div class="details-grid">
                        <div class="detail-item">
                            <span class="label">Price</span>
                            <span class="value">${{ price }}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">Quantity</span>
                            <span class="value">× {{ quantity }}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">Size</span>
                            <span class="value">{{ size }}</span>
                        </div>
                        <div class="detail-item">
                            <span class="label">Color</span>
                            <span class="value">{{ color }}</span>
                        </div>
                    </div>

                    <div class="divider"></div>

                    <div class="total-row">
                        <span class="total-label">Total Amount</span>
                        <span class="total-value">${{ total }}</span>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" @click="$emit('close')" :disabled="isProcessing">
                    Cancel
                </button>
                <ButtonComponent :loading="isProcessing" class="btn-confirm" @click="handleConfirm">
                    Confirm Order
                </ButtonComponent>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import ButtonComponent from '../layout/ButtonComponent.vue';


const props = defineProps({
    title: {
        type: String,
        default: 'Product Name'
    },
    price: {
        type: [Number, String],
        default: 0
    },
    size: {
        type: String,
        default: 'N/A'
    },
    color: {
        type: String,
        default: 'N/A'
    },
    quantity: {
        type: [Number, String],
        default: 1
    },
    total: {
        type: [Number, String],
        default: 0
    },
    loading: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['close', 'confirm']);
const isProcessing = ref(false);

const handleConfirm = async () => {
    isProcessing.value = true;

    try {
        emit('confirm');
    } catch (error) {
        isProcessing.value = false;
        console.error("Order processing failed:", error);
    }
};
</script>

<style scoped>
.btn-confirm {
    background-color: #0f172a !important;
    padding: 8px 20px;
    color: white !important;
    border-radius: 10px;
    border: none !important;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(15, 23, 42, 0.6);
    /* Slightly darker overlay */
    backdrop-filter: blur(4px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
}

.modal-box {
    background: #ffffff;
    border-radius: 20px;
    width: 420px;
    max-width: 90%;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-header {
    padding: 20px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f1f5f9;
}

.modal-title {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1e293b;
    margin: 0;
}

.modal-content {
    padding: 24px;
    color: #475569;
}

/* Product Styling */
.product-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
}

.product-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #0f172a;
    margin: 0;
}

.status-badge {
    background: #f0fdf4;
    color: #16a34a;
    padding: 4px 10px;
    border-radius: 99px;
    font-size: 0.75rem;
    font-weight: 600;
}

.details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.detail-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.label {
    font-size: 0.75rem;
    font-weight: 600;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.025em;
}

.value {
    font-size: 1rem;
    font-weight: 500;
    color: #334155;
}

.divider {
    height: 1px;
    background: #f1f5f9;
    margin: 24px 0;
}

.total-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.total-label {
    font-weight: 600;
    color: #64748b;
}

.total-value {
    font-size: 1.5rem;
    font-weight: 800;
    color: #0f172a;
}

/* Footer & Buttons */
.modal-footer {
    padding: 20px 24px;
    background: #f8fafc;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
}

.btn-secondary {
    padding: 10px 20px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    font-weight: 600;
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-secondary:hover {
    background: #f1f5f9;
    border-color: #cbd5e1;
}

.btn-primary {
    padding: 10px 20px;
    background: #2563eb;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    color: white;
    cursor: pointer;
    transition: background 0.2s;
}

.btn-primary:hover {
    background: #1d4ed8;
}

.close-btn {
    border: none;
    background: none;
    padding: 6px;
    color: #94a3b8;
    cursor: pointer;
    border-radius: 8px;
    display: flex;
    transition: all 0.2s;
}

.close-btn:hover {
    background: #f1f5f9;
    color: #475569;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(10px) scale(0.98);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}
</style>