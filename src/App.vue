<script setup lang="ts">
// import BannerComponent from '@/components/layout/BannerComponent.vue';
import HeaderComponent from '@/components/layout/HeaderComponent.vue';
import NavbarComponent from '@/components/layout/NavbarComponent.vue';
import FooterComponent from './components/layout/FooterComponent.vue';


</script>

<template>
  <div class="header">
    <HeaderComponent/>
    <NavbarComponent/>
    <!-- <BannerComponent/> -->
  </div>

  <main>
    <router-view></router-view>
  </main>

  <footer>
    <footer-component/>
  </footer>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
}
</style>