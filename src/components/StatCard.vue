<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
})
</script>

<template>
  <div class="stat-card">
    <div class="stat-card__label">
      {{ label }}
    </div>
    <div class="stat-card__value">
      {{ value }}
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  padding: 0.75rem 1rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.stat-card__label {
  font-size: 0.9rem;
  color: var(--muted);
}

.stat-card__value {
  font-size: 1.4rem;
  font-weight: bold;
}
</style>
