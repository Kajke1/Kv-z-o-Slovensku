<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true,
  },
  max: {
    type: Number,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
})

const percent = computed(() => (props.max === 0 ? 0 : Math.min(100, (props.value / props.max) * 100)))
</script>

<template>
  <div class="progress-bar">
    <div
      v-if="label"
      class="progress-bar__label"
    >
      {{ label }}
    </div>
    <div
      class="progress-bar__track"
      role="progressbar"
      :aria-valuenow="value"
      aria-valuemin="0"
      :aria-valuemax="max"
    >
      <div
        class="progress-bar__fill"
        :style="{ width: percent + '%' }"
      />
    </div>
  </div>
</template>

<style scoped>
.progress-bar__label {
  margin-bottom: 0.25rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.progress-bar__track {
  height: 8px;
  background: #e4e6ea;
}

.progress-bar__fill {
  height: 100%;
  background: var(--blue);
}
</style>
