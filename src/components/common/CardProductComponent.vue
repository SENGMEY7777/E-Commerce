<template>
    <div class="container" style="margin-top: 115px;">
        <div class="results-bar mb-3">
            <span class="results-count">
                <span v-if="activeFilterLabel" class="results-label">{{ activeFilterLabel }}</span>
            </span>
        </div>

        <div v-if="filteredProducts.length > 0" class="row g-3 g-md-4">
            <div class="col-12 col-sm-6 col-lg-4" v-for="product in filteredProducts" :key="product.id">
                <div class="card card-product border-0">
                    <router-link :to="{ name: 'viewProduct', params: { id: product.id } }">
                        <div class="card-img-wrapper">
                            <img :src="product.image" class="product-img" :alt="product.title">
                            <!-- Gender tag -->
                            <span class="gender-tag">{{ product.gender }}</span>
                        </div>
                    </router-link>

                    <div class="card-body px-0">
                        <div class="product-meta">
                            <span class="brand-tag">{{ product.brand }}</span>
                        </div>
                        <h5 class="card-title fw-bold text-truncate">{{ product.title }}</h5>
                        <p class="card-text description-text">{{ product.description }}</p>

                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div class="price-badge bg-black text-white px-3 py-2 rounded-3">
                                ${{ product.price.toFixed(2) }}
                            </div>

                            <div class="d-flex align-items-center gap-2">
                                <button
                                    class="action-icon border rounded-circle d-flex justify-content-center align-items-center heart-btn"
                                    :class="{ wishlisted: isWishlisted(product.id) }"
                                    @click.prevent="handleWishlist(product)"
                                    :aria-label="isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
                                >
                                    <svg v-if="isWishlisted(product.id)" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                                    </svg>
                                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
                                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                                    </svg>
                                </button>
 
                                <button @click="handleAddToCart(product)"
                                    class="action-icon action-icon-cart border rounded-circle d-flex justify-content-center align-items-center text-decoration-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor"
                                        class="bi bi-cart-plus" viewBox="0 0 16 16">
                                        <path
                                            d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                                        <path
                                            d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Empty state -->
        <div v-else class="empty-state">
            <div class="empty-icon">🔍</div>
            <p class="empty-title">No products found</p>
            <p class="empty-sub">Try adjusting your filters or search query</p>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { addToCart } from '@/store/card';
import { useFilters } from '@/composables/useFilters';
import { toggleWishlist, isWishlisted } from '@/store/wishlist';

import image11 from '@/assets/img/image11.webp';
import image2 from '@/assets/img/image2.jpg';
import woment from '@/assets/img/woment.jpg';
import children from '@/assets/img/children.jpg';
import image5 from '@/assets/img/image5.jpg';
import image6 from '@/assets/img/image6.jpg';
import image7 from '@/assets/img/image7.jpg';
import image8 from '@/assets/img/image8.jpg';
import image9 from '@/assets/img/image9.jpg';

import imgs1 from '@/assets/img/detail/imgs1.jpg';
import img2s1 from '@/assets/img/detail/img2s1.jpg';
import img3s1 from '@/assets/img/detail/img3s1.jpg';
import img4s1 from '@/assets/img/detail/img4s1.jpg';

const {
    selectedGender,
    selectedBrands,
    selectedCategories,
    searchQuery,
} = useFilters();

const productList = ref([
    {
        id: 1,
        title: 'Gentleman Outfit',
        brand: 'Adidas',
        gender: 'Men',
        category: 'Casuals',
        price: 200.00,
        image: image11,
        swipper: [image11, imgs1, img2s1, img3s1, img4s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 2,
        title: 'Casual T-Shirt and Pants',
        brand: 'Zara',
        gender: 'Men',
        category: 'Casuals',
        price: 49.99,
        image: image2,
        swipper: [image2, imgs1, img2s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 3,
        title: 'Women Summer Collection',
        brand: 'Nike',
        gender: 'Women',
        category: 'Casuals',
        price: 89.00,
        image: woment,
        swipper: [woment, imgs1, img2s1],
        description: 'Water-resistant urban style bomber jacket with a sleek design and comfortable fit.'
    },
    {
        id: 4,
        title: 'Children Summer Collection',
        brand: 'Cannel',
        gender: 'Children',
        category: 'Casuals',
        price: 399.00,
        image: children,
        swipper: [children, imgs1, img2s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 5,
        title: 'Casual T-Shirt and Pants',
        brand: 'Zara',
        gender: 'Men',
        category: 'Casuals',
        price: 49.99,
        image: image5,
        swipper: [image5, imgs1, img2s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 6,
        title: 'Midnight Bomber',
        brand: 'Nike',
        gender: 'Women',
        category: 'Jackets',
        price: 89.00,
        image: image6,
        swipper: [image6, imgs1, img2s1],
        description: 'Water-resistant urban style bomber jacket.'
    },
    {
        id: 7,
        title: 'Off-White T-Shirt',
        brand: 'Cannel',
        gender: 'Men',
        category: 'T-Shirts',
        price: 399.00,
        image: image7,
        swipper: [image7, imgs1, img2s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 8,
        title: 'Casual T-Shirt and Pants',
        brand: 'Adidas',
        gender: 'Men',
        category: 'Casuals',
        price: 49.99,
        image: image8,
        swipper: [image8, imgs1, img2s1],
        description: 'Premium oversized fit cotton with a unique design pattern and a comfortable fit.'
    },
    {
        id: 9,
        title: 'Midnight Bomber',
        brand: 'Nike',
        gender: 'Women',
        category: 'Jackets',
        price: 89.00,
        image: image9,
        swipper: [image9, imgs1, img2s1],
        description: 'Water-resistant urban style bomber jacket.'
    }
]);

const filteredProducts = computed(() => {
    return productList.value.filter(product => {
        const matchesGender =
            selectedGender.value === 'All' ||
            product.gender === selectedGender.value;

        const matchesBrand =
            selectedBrands.value.length === 0 ||
            selectedBrands.value.includes(product.brand);

        const matchesCategory =
            selectedCategories.value.length === 0 ||
            selectedCategories.value.includes(product.category);

        const matchesSearch =
            !searchQuery.value ||
            product.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.value.toLowerCase());

        return matchesGender && matchesBrand && matchesCategory && matchesSearch;
    });
});

const activeFilterLabel = computed(() => {
    const parts = [];
    if (selectedGender.value !== 'All') parts.push(`in ${selectedGender.value}`);
    if (selectedBrands.value.length) parts.push(`by ${selectedBrands.value.join(', ')}`);
    if (selectedCategories.value.length) parts.push(`(${selectedCategories.value.join(', ')})`);
    return parts.join(' ');
});

const handleAddToCart = (product) => {
    addToCart(product);
};

const handleWishlist = (product) => {
    const wasWishlisted = isWishlisted(product.id)
    toggleWishlist(product)
    if (wasWishlisted) {
        showToast(`"${product.title}" removed from wishlist`, 'danger')
    } else {
        showToast(`"${product.title}" added to wishlist ♥`, 'success')
    }
}
</script>

<style scoped>
.results-bar {
    display: flex;
    align-items: center;
}

.results-count {
    font-size: 13px;
    color: #888;
}

.results-count strong {
    color: #111;
    font-weight: 700;
}

.results-label {
    margin-left: 4px;
    color: #aaa;
    font-style: italic;
}

.card-product {
    background: transparent;
    padding: 12px;
    height: 500px;
    box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 6px 0px, rgba(0, 0, 0, 0.06) 0px 0px 1px 0px;
    border-radius: 14px;
    transition: box-shadow 0.2s;
}

.card-product:hover {
    box-shadow: rgba(0, 0, 0, 0.12) 0px 8px 24px;
}

.card-img-wrapper {
    width: 100%;
    height: 300px;
    overflow: hidden;
    border-radius: 10px;
    position: relative;
}

.product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
    will-change: transform;
}

.card-img-wrapper:hover .product-img {
    transform: scale(1.05);
}

/* Gender tag on image */
.gender-tag {
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(0, 0, 0, 0.65);
    color: #fff;
    font-size: 10px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 999px;
    letter-spacing: 0.04em;
    backdrop-filter: blur(4px);
}

.product-meta {
    margin-top: 8px;
    margin-bottom: 2px;
}

.brand-tag {
    font-size: 11px;
    font-weight: 600;
    color: #aaa;
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.card-title {
    font-size: 1.1rem;
    margin-bottom: 4px;
}

.card-text {
    font-size: 13px;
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
    transition: all 0.25s ease-in-out;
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

.description-text {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 40px;
}

/* Empty state */
.empty-state {
    text-align: center;
    padding: 80px 20px;
    color: #aaa;
}

.empty-icon {
    font-size: 48px;
    margin-bottom: 16px;
}

.empty-title {
    font-size: 18px;
    font-weight: 600;
    color: #555;
    margin-bottom: 6px;
}

.empty-sub {
    font-size: 14px;
}

.heart-btn.wishlisted {
    background-color: #fff0f3 !important;
    color: #e63950 !important;
    border-color: #ffc0cb !important;
}
@media (max-width: 576px) {
    .card-product {
        margin-left: -60px !important;
    }
}
</style>