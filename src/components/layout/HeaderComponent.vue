<template>
  <nav class="navbar">
    <!-- Left: Menu Icon -->
    <div class="nav-section">
      <button class="menu-btn" aria-label="Open menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
        </svg>
      </button>
    </div>

    <!-- Center: Logo -->
    <div class="logo">
      <img src="@/assets/img/high-resolution-logo-grayscale-removebg-preview.png" alt="Logo" />
    </div>

    <!-- Right: Links, Wishlist & Cart -->
    <div class="menu-right">
      <ul class="nav-list">
        <li><a href="#" class="nav-link">About</a></li>
        <li><a href="#" class="nav-link">FAQs</a></li>

        <!-- Wishlist Icon -->
        <li class="cart-wrapper">
          <button
            @click.prevent="showWishlist = !showWishlist; showCart = false"
            class="icon-button"
            :class="{ active: showWishlist }"
            aria-label="Wishlist"
          >
            <!-- Filled heart when open or has items -->
            <svg v-if="showWishlist || wishlistCount > 0" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
              fill="currentColor" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
            </svg>
            <!-- Outline heart otherwise -->
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
            </svg>
            <span v-if="wishlistCount > 0" class="cart-badge wishlist-badge">{{ wishlistCount }}</span>
          </button>

          <WishlistDropdown :show="showWishlist" @close="showWishlist = false" />
        </li>

        <!-- Cart Icon -->
        <li class="cart-wrapper">
          <button
            @click.prevent="showCart = !showCart; showWishlist = false"
            class="icon-button"
            :class="{ active: showCart }"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-2.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
            </svg>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </button>

          <DropdownComponent :show="showCart" @close="showCart = false" />
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { cartState } from '@/store/card'
import { wishlistState } from '@/store/wishlist'
import DropdownComponent from '@/components/common/DropdownComponent.vue'
import WishlistDropdown from '@/components/common/WishlistDropdown.vue'

const showCart = ref(false)
const showWishlist = ref(false)

const cartCount = computed(() =>
  cartState.items.reduce((total, item) => total + item.qty, 0)
)

const wishlistCount = computed(() => wishlistState.items.length)
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 4rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.logo img {
  height: 80px;
  width: 100px;
  object-fit: contain;
  transition: transform 0.3s ease;
}
.logo img:hover { transform: scale(1.02); }

.nav-list {
  display: flex;
  align-items: center;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  text-decoration: none;
  color: #555;
  font-size: 0.95rem;
  font-weight: 500;
  position: relative;
  transition: color 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background-color: #000;
  transition: width 0.3s ease;
}

.nav-link:hover { color: #000; }
.nav-link:hover::after { width: 100%; }

.cart-wrapper { position: relative; }

.icon-button {
  background: #ffffff;
  border: 1px solid #eee;
  cursor: pointer;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.icon-button:hover {
  background: #f8f8f8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.icon-button.active {
  background: #000;
  color: #fff;
}

.menu-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  padding: 8px;
  border-radius: 8px;
  transition: background 0.2s;
}

.menu-btn:hover { background: rgba(0,0,0,0.05); }

/* Cart badge (red) */
.cart-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ff3b30;
  color: white;
  font-size: 10px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
}

/* Wishlist badge (pink) */
.wishlist-badge { background: #e63950; }

@media (max-width: 768px) {
  .nav-link { display: none; }
  .navbar { padding: 0.5rem 1rem; }
}
</style>