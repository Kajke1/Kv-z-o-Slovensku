<script setup>
// Zaškrtávacie políčko s podporou v-model
defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="toggle-switch">
    <input
      type="checkbox"
      :checked="modelValue"
      @change="emit('update:modelValue', $event.target.checked)"
    >
    {{ label }}
  </label>
</template>

<style scoped>
.toggle-switch {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.toggle-switch input {
  width: 1.1rem;
  height: 1.1rem;
  accent-color: var(--blue);
}
</style>
