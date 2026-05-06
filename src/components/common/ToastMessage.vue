<template>
  <div class="toast-container position-fixed bottom-0 end-0 p-4" style="z-index: 10000">
    <div 
      ref="toastElement" 
      class="toast custom-toast border-0 shadow-lg" 
      role="alert" 
      aria-live="assertive" 
      aria-atomic="true"
    >
      <div class="d-flex align-items-center p-2">
        <!-- Icon Section with dynamic color based on variant -->
        <div :class="['icon-box ms-2', `bg-${variant}-subtle text-${variant}`]">
          <i v-if="variant === 'success'" class="bi bi-check-lg"></i>
          <i v-else-if="variant === 'danger'" class="bi bi-x-lg"></i>
          <i v-else class="bi bi-info-lg"></i>
        </div>

        <div class="toast-body fw-medium py-3 ps-3 pe-4 text-dark">
          {{ message || 'Action completed successfully' }}
        </div>

        <button 
          type="button" 
          class="btn-close me-2 m-auto shadow-none" 
          data-bs-dismiss="toast" 
          aria-label="Close"
        ></button>
      </div>
      
      <!-- Progress Bar (Optional but looks cool) -->
      <div class="toast-progress" :class="`bg-${variant}`"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as bootstrap from 'bootstrap';

const props = defineProps({
  message: { type: String, default: '' },
  variant: { type: String, default: 'success' } 
});

const toastElement = ref(null);
let toastInstance = null;

onMounted(() => {
  toastInstance = new bootstrap.Toast(toastElement.value, {
    delay: 4000 
  });
});

const show = () => {
  toastInstance.show();
};

defineExpose({ show });
</script>

<style scoped>
.custom-toast {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  min-width: 300px;
  overflow: hidden;
}

.toast {
  border-left: 5px solid black !important;
}

.icon-box {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 1.2rem;
}

.toast-body {
  font-size: 0.95rem;
  letter-spacing: -0.01em;
}

/* Progress bar animation */
.toast-progress {
  height: 3px;
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
  opacity: 0.6;
}

/* Logic for progress animation when toast is shown */
.toast.showing .toast-progress,
.toast.show .toast-progress {
  animation: progress 4s linear forwards;
}

@keyframes progress {
  from { width: 100%; }
  to { width: 0%; }
}

/* Dark mode support (Optional) */
@media (prefers-color-scheme: dark) {
  .custom-toast {
    background: rgba(33, 37, 41, 0.95);
  }
  .toast-body {
    color: #f8f9fa !important;
  }
}
</style>