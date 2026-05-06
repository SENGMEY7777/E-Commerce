import { ref, computed } from 'vue';

// Shared reactive filter state across all components
const selectedGender = ref('All'); // All, Men, Women, Children
const selectedBrands = ref([]);    // e.g. ['Adidas', 'Nike']
const selectedCategories = ref([]); // e.g. ['T-Shirts', 'Hoodies']
const searchQuery = ref('');
const selectedBrandNav = ref(''); // for Brand nav pill

export function useFilters() {
    const filterByGender = (gender) => {
        selectedGender.value = gender;
        selectedBrandNav.value = '';
    };

    const filterByBrandNav = () => {
        selectedBrandNav.value = 'Brand';
        selectedGender.value = 'All';
    };

    const toggleBrand = (brand) => {
        const idx = selectedBrands.value.indexOf(brand);
        if (idx === -1) selectedBrands.value.push(brand);
        else selectedBrands.value.splice(idx, 1);
    };

    const toggleCategory = (cat) => {
        const idx = selectedCategories.value.indexOf(cat);
        if (idx === -1) selectedCategories.value.push(cat);
        else selectedCategories.value.splice(idx, 1);
    };

    const resetBrands = () => { selectedBrands.value = []; };
    const resetCategories = () => { selectedCategories.value = []; };

    return {
        selectedGender,
        selectedBrands,
        selectedCategories,
        searchQuery,
        selectedBrandNav,
        filterByGender,
        filterByBrandNav,
        toggleBrand,
        toggleCategory,
        resetBrands,
        resetCategories,
    };
}