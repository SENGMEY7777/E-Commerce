<template>
  <button 
    class="btn"
    v-bind="$attrs"
    :disabled="loading"
    :class="{ 'is-loading': loading }"
    @click="$emit('click')"
  >
    <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
    <span v-if="loading">Processing...</span>
    <span v-if="!loading">
        <slot/>
    </span>
  </button>
</template>

<script setup>
defineProps({
  loading: { type: Boolean, default: false }
});
defineEmits(['click']);
</script>

<style scoped>
.btn {
  height: 60px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  border: 1px solid black;
  background-color: transparent;
  color: black;
}

.btn:hover,
.btn:disabled {
  color: white !important;
  background-color: black !important;
  border-color: black;
  opacity: 1; 
}

.spinner-border {
  color: white;
}
</style>