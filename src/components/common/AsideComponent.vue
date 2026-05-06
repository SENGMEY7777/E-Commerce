<template>
    <div class="header-menu gap-2 d-flex justify-content-start align-items-center mt-lg-5 mt-3">
        <span class="link-home">Home</span>
        <span class="link-home">/</span>
        <span class="link-home">Wink Collection</span>
    </div>

    <div class="brand-collection">TENN X Collection</div>

    <div v-if="selectedBrands.length > 0 || selectedCategories.length > 0" class="active-filters">
        <span
            v-for="brand in selectedBrands" :key="'b-' + brand"
            class="filter-chip"
            @click="toggleBrand(brand)"
        >{{ brand }} <span class="chip-x">×</span></span>
        <span
            v-for="cat in selectedCategories" :key="'c-' + cat"
            class="filter-chip filter-chip-cat"
            @click="toggleCategory(cat)"
        >{{ cat }} <span class="chip-x">×</span></span>
        <button class="chip-clear-all" @click="clearAll">Clear all</button>
    </div>

    <div class="card card-aside border-0 mt-4 d-none d-lg-block">

        <!-- Brand Section -->
        <div class="filter-section mb-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="filter-title">Brand</span>
                <span class="reset-link" @click="resetBrands">Reset</span>
            </div>

            <div
                v-for="brand in allBrands"
                :key="brand"
                class="filter-item d-flex justify-content-between align-items-center mb-2"
                @click="toggleBrand(brand)"
            >
                <div class="form-check">
                    <input
                        class="form-check-input custom-check"
                        type="checkbox"
                        :id="'brand-' + brand"
                        :checked="selectedBrands.includes(brand)"
                        @click.stop="toggleBrand(brand)"
                        readonly
                    />
                    <label class="form-check-label ms-2" :for="'brand-' + brand">{{ brand }}</label>
                </div>
                <span class="count-badge">{{ brandCountMap[brand] }}</span>
            </div>
        </div>

        <div class="section-divider"></div>

        <!-- Category Section -->
        <div class="filter-section mt-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="filter-title">Category</span>
                <span class="reset-link" @click="resetCategories">Reset</span>
            </div>

            <div
                v-for="cat in allCategories"
                :key="cat"
                class="filter-item d-flex justify-content-between align-items-center mb-2"
                @click="toggleCategory(cat)"
            >
                <div class="form-check">
                    <input
                        class="form-check-input custom-check"
                        type="checkbox"
                        :id="'cat-' + cat"
                        :checked="selectedCategories.includes(cat)"
                        @click.stop="toggleCategory(cat)"
                        readonly
                    />
                    <label class="form-check-label ms-2" :for="'cat-' + cat">{{ cat }}</label>
                </div>
                <span class="count-badge">{{ categoryCountMap[cat] }}</span>
            </div>
        </div>

    </div>
</template>

<script setup>
import { useFilters } from '@/composables/useFilters';

const {
    selectedBrands,
    selectedCategories,
    toggleBrand,
    toggleCategory,
    resetBrands,
    resetCategories,
} = useFilters();

const allBrands = ['Adidas', 'Nike', 'Zara', 'Cannel'];
const allCategories = ['Sneakers', 'T-Shirts', 'Jackets', 'Jerseys', 'Hoodies', 'Casuals'];

const brandCountMap = { Adidas: 120, Nike: 20, Zara: 30, Cannel: 10 };
const categoryCountMap = { Sneakers: 120, 'T-Shirts': 10, Jackets: 120, Jerseys: 30, Hoodies: 130, Casuals: 130 };

const clearAll = () => {
    resetBrands();
    resetCategories();
};
</script>

<style scoped>
.link-home {
    color: #D0D0D0;
    font-size: 14px;
}

.brand-collection {
    font-size: 20px;
    font-weight: 700;
    margin-top: 10px;
    color: #000;
}

/* Active chips */
.active-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 12px;
}

.filter-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: #111;
    color: #fff;
    font-size: 12px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.2s;
}

.filter-chip:hover { background: #333; }

.filter-chip-cat {
    background: #555;
}

.chip-x {
    font-size: 14px;
    opacity: 0.7;
    line-height: 1;
}

.chip-clear-all {
    background: none;
    border: 1px solid #ddd;
    border-radius: 999px;
    font-size: 12px;
    color: #888;
    padding: 4px 10px;
    cursor: pointer;
    transition: all 0.2s;
}

.chip-clear-all:hover {
    border-color: #111;
    color: #111;
}

/* Sidebar */
.card-aside { background: transparent; }

.filter-title {
    font-size: 15px;
    font-weight: 700;
    color: #1a1a1a;
    letter-spacing: 0.01em;
}

.reset-link {
    font-size: 12px;
    color: #bbb;
    cursor: pointer;
    transition: color 0.2s;
    font-weight: 500;
}

.reset-link:hover { color: #111; }

.section-divider {
    height: 1px;
    background: #f0f0f0;
    margin: 0 0 4px;
}

.filter-item {
    cursor: pointer;
    padding: 3px 0;
    border-radius: 8px;
    transition: background 0.15s;
}

.filter-item:hover { background: #fafafa; }

.form-check-label {
    font-size: 14px;
    color: #4F4F4F;
    font-weight: 500;
    cursor: pointer;
    user-select: none;
}

.count-badge {
    font-size: 11px;
    min-width: 34px;
    height: 22px;
    padding: 0 8px;
    border-radius: 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 4px;
    color: #a8a6a6;
    background: #fff;
    font-weight: 500;
}

/* Custom Checkbox */
.custom-check {
    width: 1.15rem;
    height: 1.15rem;
    border-radius: 5px !important;
    border: 1.5px solid #E0E0E0;
    cursor: pointer;
    transition: all 0.2s;
}

.custom-check:checked {
    background-color: #000;
    border-color: #000;
}

/* Responsive */
@media (max-width: 991px) {
    .card-aside {
        padding: 15px;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
}

@media (max-width: 576px) {
    .card-aside,
    .header-menu,
    .brand-collection {
        display: none !important;
    }
}
</style>