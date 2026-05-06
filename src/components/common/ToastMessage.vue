<template>
  <div class="toast-container position-fixed bottom-0 end-0 p-4" style="z-index: 10000">
    <div ref="toastElement" class="toast custom-toast border-0 shadow-lg" :class="`border-start-variant-${variant}`"
      role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex align-items-center p-2">
        <!-- Icon Section -->
        <div :class="['icon-box ms-2', `bg-${variant}-subtle text-${variant}`]">
          <i v-if="variant === 'success'" class="bi bi-check-circle-fill"></i>
          <i v-else-if="variant === 'danger'" class="bi bi-exclamation-octagon-fill"></i>
          <i v-else-if="variant === 'warning'" class="bi bi-exclamation-triangle-fill"></i>
          <i v-else class="bi bi-info-circle-fill"></i>
        </div>

        <div class="toast-body d-flex flex-column py-2 ps-3 pe-4">
          <span class="fw-bold text-capitalize mb-0 text-dark-emphasis" style="font-size: 0.85rem;">
            {{ variant }}
          </span>
          <span class="text-secondary" style="font-size: 0.9rem; line-height: 1.4;">
            {{ message || 'Action completed successfully' }}
          </span>
        </div>

        <button type="button" class="btn-close me-2 m-auto shadow-none" data-bs-dismiss="toast"
          aria-label="Close"></button>
      </div>

      <!-- Animated Progress Bar -->
      <div class="toast-progress-container">
        <div class="toast-progress" :class="`bg-${variant}`"></div>
      </div>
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
    delay: 4500 // Increased slightly for better readability
  });
});

const show = () => {
  toastInstance.show();
};

defineExpose({ show });
</script>

<style scoped>
.custom-toast {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  min-width: 320px;
  overflow: hidden;
  transition: all 0.3s ease;
}

/* Dynamic Border Colors */
.border-start-variant-success {
  border-left: 6px solid #198754 !important;
}

.border-start-variant-danger {
  border-left: 6px solid #dc3545 !important;
}

.border-start-variant-info {
  border-left: 6px solid #0dcaf0 !important;
}

.border-start-variant-warning {
  border-left: 6px solid #ffc107 !important;
}

.icon-box {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 1.3rem;
}

/* Better Progress Bar Container */
.toast-progress-container {
  height: 4px;
  width: 100%;
  background: rgba(0, 0, 0, 0.05);
  position: absolute;
  bottom: 0;
  left: 0;
}

.toast-progress {
  height: 100%;
  width: 100%;
  opacity: 0.8;
}

.toast.showing .toast-progress,
.toast.show .toast-progress {
  animation: progress 4.5s linear forwards;
}

@keyframes progress {
  from {
    width: 100%;
  }

  to {
    width: 0%;
  }
}

@media (prefers-color-scheme: dark) {
  .custom-toast {
    background: rgba(43, 48, 53, 0.98);
  }

  .text-secondary {
    color: #adb5bd !important;
  }

  .text-dark-emphasis {
    color: #f8f9fa !important;
  }
}
</style>