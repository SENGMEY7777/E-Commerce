<template>
  <button 
    class="btn d-flex align-items-center justify-content-center gap-2" 
    :disabled="loading || disabled"
    :type="type"
  >
    <span 
      v-if="loading" 
      class="spinner-border spinner-border-sm" 
      role="status" 
      aria-hidden="true"
    ></span>
    <slot v-if="!loading"></slot>
    <span v-else>Loading...</span>
  </button>
</template>

<script setup>
defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button'
  }
})
</script>

<style scoped>
.btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.btn  {
    background-color: black !important;
}
</style>