<template>
    <div class="container" style="margin-top: 50px; margin-bottom: 50px;">
        <nav class="breadcrumb feature-link">
            <router-link to="/" class="breadcrumb-item home-link">
                Home
            </router-link>

            <span class="separator">/</span>

            <span class="breadcrumb-item active">
                {{ product.title }}
            </span>
        </nav>
        <div class="row g-5" v-if="product">
            <!-- Image Column -->
            <div class="col-lg-5">
                <div class="main-image-container mb-4 text-center">
                    <img :src="activeImage || product.image" class="img-fluid main-product-img shadow-sm"
                        :alt="product.title">
                </div>
                <div class="swiper-container-wrapper px-2" v-if="product?.swipper">
                    <swiper :slides-per-view="4" :space-between="12" class="thumbSwiper">
                        <swiper-slide v-for="(img, i) in product.swipper" :key="i" @click="activeImage = img">
                            <div class="thumb-item" :class="{ active: activeImage === img }">
                                <img :src="img" class="img-fluid" alt="thumb">
                            </div>
                        </swiper-slide>
                    </swiper>
                </div>
            </div>

            <!-- Content Column -->
            <div class="col-lg-7">
                <h1 class="display-6 fw-bold mb-3">{{ product.title }}</h1>
                <p class="text-muted mb-3 lh-base text-des" style="max-width: 600px;">{{ product.description }}</p>

                <!-- Rating -->
                <div class="d-flex align-items-center gap-2 mb-3">
                    <div class="text-warning d-flex align-items-center gap-2">
                        <svg v-for="i in 4" :key="i" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                            fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                            <path
                                d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                        </svg>
                        <div class="star-gray">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                                class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path
                                    d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg>
                        </div>
                    </div>
                    <span class="text-muted small fw-medium">(4.5k reviews)</span>
                </div>

                <h3 class="fw-bold text-orange mb-4">${{ product.price.toFixed(2) }}</h3>

                <!-- Size Selection -->
                <div class="mb-4">
                    <label class="fw-bold d-block mb-3">Select Size</label>
                    <div class="d-flex gap-2">
                        <button v-for="size in sizes" :key="size" @click="selectedSize = size"
                            :class="['btn-size', { active: selectedSize === size }]">
                            {{ size }}
                        </button>
                    </div>
                </div>

                <!-- Color Selection -->
                <div class="mb-4">
                    <label class="fw-bold d-block mb-3">Colours Available</label>
                    <div class="d-flex gap-3">
                        <div v-for="color in colors" :key="color.hex" @click="selectedColor = color"
                            :class="['color-dot', { active: selectedColor.hex === color.hex }]"
                            :style="{ backgroundColor: color.hex }">
                        </div>
                        <small class="ms-2 text-muted mt-1">{{ selectedColor.name }}</small>
                    </div>
                </div>

                <!-- Quantity Selection -->
                <div class="mb-5">
                    <label class="fw-bold d-block mb-3">Quantity</label>
                    <div class="quantity-group d-flex align-items-center border rounded-pill p-1"
                        style="width: fit-content;">
                        <button class="btn btn-qty rounded-circle" @click="updateQty(-1)" :disabled="quantity <= 1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor"
                                class="bi bi-dash" viewBox="0 0 16 16">
                                <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
                            </svg>
                        </button>
                        <span class="px-4 fw-bold text-dark">{{ quantity }}</span>
                        <button class="btn btn-qty rounded-circle" @click="updateQty(1)">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor"
                                class="bi bi-plus-lg" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div class="d-grid">
                    <BaseButton :loading="isBuying" @click="handlePurchase"
                        class="btn btn-buy rounded-pill py-3 fw-bold">
                        Buy This Product
                    </BaseButton>
                </div>

                <toast-message ref="purchaseToast"
                    :message="`Successfully purchased ${product?.title}. Your order is on the way!`"
                    variant="success" />

                <!-- Updated Modal with Product Details -->
                <transition name="fade">
                    <BaseModal v-if="showModal" :title="product.title" :price="product.price.toFixed(2)"
                        :quantity="quantity" :size="selectedSize" :color="selectedColor.name"
                        :total="(product.price * quantity).toFixed(2)" @close="showModal = false"
                        @confirm="confirmPurchase" />
                </transition>

            </div>
        </div>
    </div>

    <!-- Related Products Section -->
    <section class="product-relete">
        <div class="container">
            <h2>Product Related</h2>
            <div class="row g-4">
                <div class="col-12 col-md-6 col-lg-4 col-xl-3" v-for="item in relatedProducts" :key="item.id">
                    <div class="card card-product border-0 mt-3">
                        <div class="card-img-wrapper">
                            <img :src="item.image" class="product-img" :alt="item.title">
                        </div>
                        <div class="card-body px-0">
                            <h5 class="card-title fw-bold">{{ item.title }}</h5>
                            <p class="card-text text-truncate">{{ item.description }}</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <div class="price-badge bg-black text-white px-3 py-2 rounded-3">${{
                                    item.price.toFixed(2) }}</div>
                                <div class="d-flex align-items-center gap-2">
                                    <div
                                        class="action-icon border rounded-circle d-flex justify-content-center align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                            fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
                                            <path
                                                d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                                        </svg>
                                    </div>
                                    <router-link :to="{ name: 'viewProduct', params: { id: item.id } }"
                                        class="action-icon action-icon-cart border rounded-circle d-flex justify-content-center align-items-center text-decoration-none">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                            fill="currentColor" class="bi bi-cart-plus" viewBox="0 0 16 16">
                                            <path
                                                d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                                            <path
                                                d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                        </svg>
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'

// Image Imports (Assuming these paths are correct)
import image11 from '@/assets/img/image11.webp'
import image2 from '@/assets/img/image2.jpg'
import women2 from '@/assets/img/women2.jpg';
import children from '@/assets/img/children.jpg';
import image5 from '@/assets/img/image5.jpg'
import image6 from '@/assets/img/image6.jpg'
import image7 from '@/assets/img/image7.jpg'
import image8 from '@/assets/img/image8.jpg'
import image9 from '@/assets/img/image9.jpg'

import imgs1 from '@/assets/img/detail/imgs1.jpg';
import img2s1 from '@/assets/img/detail/img2s1.jpg';
import img3s1 from '@/assets/img/detail/img3s1.jpg';
import img4s1 from '@/assets/img/detail/img4s1.jpg';

// import women2 from '@/assets/img/women2.jpg';
import women3 from '@/assets/img/women3.jpg';
import women4 from '@/assets/img/women4.jpg';
import woment5 from '@/assets/img/woment5.jpg';

import BaseButton from '../common/BaseButton.vue'
import BaseModal from '../common/BaseModal.vue'
import ToastMessage from '../common/ToastMessage.vue'

const route = useRoute()

// States
const activeImage = ref(null)
const selectedSize = ref('L')
const quantity = ref(1)
const showModal = ref(false)
const isBuying = ref(false)
const isConfirming = ref(false)
const purchaseToast = ref(null);


const sizes = ['XS', 'S', 'M', 'L', 'XL']
const colors = [
    { hex: '#FFA07A', name: 'Light Salmon' },
    { hex: '#B2E2E2', name: 'Tiffany Blue' },
    { hex: '#3498db', name: 'Ocean Blue' },
    { hex: '#e2f2b2', name: 'Lime Mist' }
]
const selectedColor = ref(colors[1]) // Default to Tiffany Blue

const allProducts = [
    { id: 1, title: 'Gentleman Outfit', price: 200.00, image: image11,swipper: [image11, imgs1, img2s1, img3s1, img4s1], description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.' },
    { id: 2, title: 'Causul T-Shirt and Pants', price: 49.99, image: image2, description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.' },
    { id: 3, title: 'Midnight Bomber', price: 89.00, image: women2, swipper: [women2, women3, women4, woment5], description: 'Water-resistant urban style.' },
    { id: 4, title: 'Off-White T-Shirt', price: 399.00, image: children, description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.' },
    { id: 5, title: 'Summer Collection', price: 49.99, image: image5, description: 'Premium oversized fit cotton with a unique design pattern.' },
    { id: 6, title: 'Urban Jacket', price: 89.00, image: image6, description: 'Water-resistant urban style.' },
    { id: 7, title: 'Street Style', price: 399.00, image: image7, description: 'Premium oversized fit cotton.' },
    { id: 8, title: 'Daily Wear', price: 49.99, image: image8, description: 'Premium oversized fit cotton.' },
    { id: 9, title: 'Night Explorer', price: 89.00, image: image9, description: 'Water-resistant urban style.' }
]

const product = computed(() => allProducts.find(p => p.id === parseInt(route.params.id)))
const relatedProducts = computed(() => allProducts.filter(p => p.id !== parseInt(route.params.id)).slice(0, 4))

const updateQty = (val) => {
    if (quantity.value + val >= 1) quantity.value += val
}

watch(() => route.params.id, (newId) => {
    const found = allProducts.find(p => p.id === parseInt(newId));
    if (found) {
        activeImage.value = found.image; 
    }
    quantity.value = 1;
    window.scrollTo(0, 0);
}, { immediate: true });

const handlePurchase = async () => {
    isBuying.value = true
    await new Promise(resolve => setTimeout(resolve, 800))
    isBuying.value = false
    showModal.value = true
}


const confirmPurchase = async () => {
    isConfirming.value = true;

    try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        showModal.value = false;
        if (purchaseToast.value) {
            purchaseToast.value.show();
        }
    } catch (error) {
        console.error("Purchase failed:", error);
    } finally {
        isConfirming.value = false;
    }
};
</script>

<style scoped>

.card-img-wrapper {
    overflow: hidden;
    border-radius: 20px;
}

/* image */
.product-img {
    width: 100%;
    height: 220px; /* adjust as needed */
    object-fit: cover;

    transition: transform 0.4s ease, filter 0.4s ease;
}

/* hover */
.card-img-wrapper:hover .product-img {
    transform: scale(1.08);
    filter: brightness(1.05);
}

.feature-link {
    font-size: 14px;
    color: #666;
    display: flex;
    align-items: center;
    gap: 6px;
}

.breadcrumb-item {
    cursor: pointer;
    transition: 0.2s;
    font-size: 18px !important;
}

.home-link {
    text-decoration: none;
    color: #666;
}

.breadcrumb-item:hover,
.home-link:hover {
    color: #000;
}

.breadcrumb-item.active {
    color: #000;
    font-weight: 600;
    cursor: default;
}

.separator {
    color: #aaa;
}

.text-des {
    font-size: 18px;
}

.star-gray {
    color: #ddd;
    margin-top: -5px;
}

.main-product-img {
    border-radius: 40px;
    width: 100%;
    max-height: 550px;
    object-fit: cover;
    
}

.text-orange {
    color: #FF6B00;
}

/* Size Selection */
.btn-size {
    width: 48px;
    height: 48px;
    border: 1px solid #eee;
    background: white;
    border-radius: 12px;
    font-weight: 600;
    transition: 0.3s;
}

.btn-size.active {
    background-color: #FF6B00;
    color: white;
    border-color: #FF6B00;
}

/* Color Selection */
.color-dot {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    cursor: pointer;
    position: relative;
    transition: 0.2s;
}

.color-dot.active::after {
    content: '';
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    border: 2px solid #ddd;
    border-radius: 50%;
}

/* Quantity Selector */
.quantity-group {
    background-color: #f8f9fa;
    width: fit-content;
}

.btn-qty {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.btn-qty:hover:not(:disabled) {
    background-color: #f0f0f0;
}

/* Thumbnails */
.thumb-item {
    width: 100%;
    aspect-ratio: 1/1;
    border-radius: 15px;
    overflow: hidden;
    cursor: pointer;
    border: 2px solid transparent;
    transition: 0.3s;
}

.thumb-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.thumb-item.active {
    border-color: #FF6B00;
}

/* Buy Button */
.btn-buy {
    background-color: #000;
    color: #fff;
    font-size: 1.1rem;
    border: none;
    transition: 0.3s;
}

.btn-buy:hover {
    background-color: #222;
    transform: translateY(-2px);
}

.card-product {
    background: transparent;
    padding: 12px;
    height: 500px;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px;
}

.card-img-wrapper {
    width: 100%;
    height: 350px;
    overflow: hidden;
    border-radius: 10px;
}

.product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.card-title {
    font-size: 1.4rem;
}

.card-text {
    font-size: 14px;
    color: #818283;
}

.bg-black {
    background-color: #000 !important;
}

.price-badge {
    font-weight: 600;
    font-size: 0.9rem;
}

.action-icon {
    width: 40px;
    height: 40px;
    cursor: pointer;
    background-color: white !important;
    /* Add this transition line */
    transition: all 0.3s ease-in-out;
    border: 1px solid #ddd !important;
    display: flex;
    align-items: center;
    justify-content: center;
    color: black !important;
}

.action-icon-cart:hover {
    background-color: #000 !important;
    color: white !important;
    border-color: #000 !important;
    transform: translateY(-2px);
}


</style>