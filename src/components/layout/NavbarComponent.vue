<template>
    <div class="sub-navbar-wrapper">
        <div class="sub-navbar">
            <!-- LEFT: Clothing label -->
            <div class="sub-left">
                <button class="pill pill-label">
                    Clothing <i class="bi bi-chevron-down"></i>
                </button>
                <button class="pill">New Arrivals</button>
                <button class="pill">Sale</button>
            </div>

            <!-- CENTER: Search -->
            <div class="sub-center">
                <div class="search-container">
                    <span class="search-icon-wrapper">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input type="text" v-model="searchQuery" placeholder="Search products..." />
                </div>
            </div>

            <!-- RIGHT: Gender + Brand filters -->
            <div class="sub-right">
                <button
                    class="pill"
                    :class="{ active: selectedGender === 'Men' }"
                    @click="filterByGender('Men')"
                >Men</button>

                <button
                    class="pill"
                    :class="{ active: selectedGender === 'Women' }"
                    @click="filterByGender('Women')"
                >Women</button>

                <button
                    class="pill"
                    :class="{ active: selectedGender === 'Children' }"
                    @click="filterByGender('Children')"
                >Children</button>

                <!-- Brand dropdown pill -->
                <div class="brand-dropdown-wrapper" ref="brandDropdownRef">
                    <button
                        class="pill pill-brand"
                        :class="{ active: brandDropdownOpen || selectedBrands.length > 0 }"
                        @click="toggleBrandDropdown"
                    >
                        Brand
                        <span v-if="selectedBrands.length > 0" class="brand-count">{{ selectedBrands.length }}</span>
                        <svg class="chevron" :class="{ rotated: brandDropdownOpen }" xmlns="http://www.w3.org/2000/svg"
                            width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                            stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    <!-- Dropdown panel -->
                    <Transition name="dropdown">
                        <div v-if="brandDropdownOpen" class="brand-dropdown">
                            <div class="dropdown-header">
                                <span class="dropdown-title">Filter by Brand</span>
                                <button class="dropdown-reset" @click.stop="resetBrands">Reset</button>
                            </div>
                            <div
                                v-for="brand in allBrands"
                                :key="brand"
                                class="dropdown-item"
                                @click.stop="toggleBrand(brand)"
                            >
                                <span class="dropdown-check" :class="{ checked: selectedBrands.includes(brand) }">
                                    <svg v-if="selectedBrands.includes(brand)" xmlns="http://www.w3.org/2000/svg"
                                        width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                        stroke-width="3">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span class="dropdown-label">{{ brand }}</span>
                                <span class="dropdown-count">{{ brandCount(brand) }}</span>
                            </div>
                        </div>
                    </Transition>
                </div>

                <!-- All button -->
                <button
                    class="pill pill-all"
                    :class="{ active: selectedGender === 'All' && selectedBrands.length === 0 }"
                    @click="clearAllFilters"
                >All</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useFilters } from '@/composables/useFilters';

const {
    selectedGender,
    selectedBrands,
    searchQuery,
    filterByGender,
    toggleBrand,
    resetBrands,
} = useFilters();

const brandDropdownOpen = ref(false);
const brandDropdownRef = ref(null);

const allBrands = ['Adidas', 'Nike', 'Zara', 'Cannel'];

// Count how many products per brand (static for now, can be made dynamic)
const brandCountMap = { Adidas: 120, Nike: 20, Zara: 30, Cannel: 10 };
const brandCount = (brand) => brandCountMap[brand] || 0;

const toggleBrandDropdown = () => {
    brandDropdownOpen.value = !brandDropdownOpen.value;
};

const clearAllFilters = () => {
    filterByGender('All');
    resetBrands();
};

// Close dropdown on outside click
const handleOutsideClick = (e) => {
    if (brandDropdownRef.value && !brandDropdownRef.value.contains(e.target)) {
        brandDropdownOpen.value = false;
    }
};

onMounted(() => document.addEventListener('click', handleOutsideClick));
onUnmounted(() => document.removeEventListener('click', handleOutsideClick));
</script>

<style scoped>
.sub-navbar-wrapper {
    background: rgba(255, 255, 255, 0.82);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 8px 0;
    position: sticky;
    top: 70px;
    z-index: 999;
    border-bottom: 1px solid rgba(0,0,0,0.06);
}

.sub-navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 50px;
}

.sub-left,
.sub-right {
    display: flex;
    align-items: center;
    gap: 8px;
}

/* Pill base */
.pill {
    border: 1px solid transparent;
    background: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
    padding: 8px 16px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 500;
    color: #444;
    cursor: pointer;
    transition: all 0.22s ease;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 5px;
}

.pill:hover {
    background: #111;
    color: #fff;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.pill.active {
    background: #111;
    color: #fff;
    border-color: #111;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.pill-all {
    font-weight: 600;
    letter-spacing: 0.02em;
}

.pill-brand {
    gap: 6px;
}

.brand-count {
    background: #fff;
    color: #111;
    font-size: 10px;
    font-weight: 700;
    border-radius: 999px;
    padding: 1px 6px;
    min-width: 18px;
    text-align: center;
}

.chevron {
    transition: transform 0.22s ease;
    flex-shrink: 0;
}

.chevron.rotated {
    transform: rotate(180deg);
}

/* Search */
.sub-center {
    flex: 1;
    max-width: 480px;
    margin: 0 auto;
}

.search-container {
    position: relative;
    display: flex;
    align-items: center;
}

.search-icon-wrapper {
    position: absolute;
    left: 16px;
    display: flex;
    align-items: center;
    color: #a0a0a0;
    pointer-events: none;
    transition: color 0.25s ease;
}

input {
    width: 100%;
    padding: 11px 18px 11px 48px;
    font-size: 14px;
    color: #333;
    background: #f5f5f7;
    border: 1.5px solid transparent;
    border-radius: 12px;
    outline: none;
    transition: all 0.25s ease;
}

input:hover { background: #efeff2; }

input:focus {
    background: #fff;
    border-color: #111;
    box-shadow: 0 0 0 3px rgba(0,0,0,0.06);
}

.search-container:focus-within .search-icon-wrapper { color: #111; }

/* Brand dropdown */
.brand-dropdown-wrapper {
    position: relative;
}

.brand-dropdown {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    background: #fff;
    border: 1px solid rgba(0,0,0,0.08);
    border-radius: 16px;
    box-shadow: 0 12px 36px rgba(0,0,0,0.12);
    min-width: 220px;
    padding: 6px 0;
    z-index: 100;
    overflow: hidden;
}

.dropdown-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px 10px;
    border-bottom: 1px solid #f0f0f0;
}

.dropdown-title {
    font-size: 12px;
    font-weight: 600;
    color: #888;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.dropdown-reset {
    font-size: 12px;
    color: #bbb;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
    transition: color 0.2s;
}

.dropdown-reset:hover { color: #111; }

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    cursor: pointer;
    transition: background 0.15s;
}

.dropdown-item:hover { background: #f8f8f8; }

.dropdown-check {
    width: 18px;
    height: 18px;
    border: 1.5px solid #ddd;
    border-radius: 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s;
}

.dropdown-check.checked {
    background: #111;
    border-color: #111;
    color: #fff;
}

.dropdown-label {
    flex: 1;
    font-size: 14px;
    font-weight: 500;
    color: #333;
}

.dropdown-count {
    font-size: 11px;
    color: #aaa;
    background: #f5f5f5;
    border-radius: 6px;
    padding: 2px 8px;
}

/* Dropdown transition */
.dropdown-enter-active,
.dropdown-leave-active {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.dropdown-enter-from,
.dropdown-leave-to {
    opacity: 0;
    transform: translateY(-6px) scale(0.97);
}

/* Responsive */
@media (max-width: 1100px) {
    .sub-navbar { padding: 0 20px; gap: 14px; }
}

@media (max-width: 900px) {
    .sub-navbar {
        flex-direction: column;
        padding: 10px 15px;
    }
    .sub-center {
        width: 100%;
        order: -1;
    }
    .sub-left,
    .sub-right {
        width: 100%;
        overflow-x: auto;
        padding-bottom: 6px;
        scrollbar-width: none;
    }
    .sub-left::-webkit-scrollbar,
    .sub-right::-webkit-scrollbar { display: none; }
}
</style>