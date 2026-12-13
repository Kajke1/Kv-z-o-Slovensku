<script setup>
// Univerzálne tlačidlo. Ak dostane prop `to`, vykreslí sa ako RouterLink, inak ako <button>.
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'ghost', 'danger'].includes(value),
  },
  to: {
    type: [String, Object],
    default: null,
  },
  type: {
    type: String,
    default: 'button',
  },
  block: {
    type: Boolean,
    default: false,
  },
})

const isLink = computed(() => props.to !== null)
</script>

<template>
  <component
    :is="isLink ? RouterLink : 'button'"
    :to="isLink ? to : undefined"
    :type="isLink ? undefined : type"
    class="base-button"
    :class="[`base-button--${variant}`, { 'base-button--block': block }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.base-button {
  display: inline-block;
  padding: 0.55rem 1.1rem;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font: inherit;
  font-weight: bold;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
}

.base-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.base-button--primary {
  background: var(--blue);
  color: #fff;
}

.base-button--primary:hover:not(:disabled) {
  background: var(--blue-dark);
}

.base-button--secondary {
  background: #fff;
  color: var(--blue);
  border-color: var(--blue);
}

.base-button--secondary:hover {
  background: var(--blue-light);
}

.base-button--ghost {
  background: none;
  color: var(--text);
  text-decoration: underline;
}

.base-button--danger {
  background: var(--red);
  color: #fff;
}

.base-button--block {
  display: block;
  width: 100%;
}
</style>
