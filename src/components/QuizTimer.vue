<script setup>
// Zobrazenie zostávajúceho času na otázku
import { computed } from 'vue'

const props = defineProps({
  remaining: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
})

const isUrgent = computed(() => props.remaining <= 5)
</script>

<template>
  <div
    class="quiz-timer"
    :class="{ 'quiz-timer--urgent': isUrgent }"
  >
    Čas: <strong>{{ remaining }} s</strong> <span class="quiz-timer__total">z {{ total }} s</span>
  </div>
</template>

<style scoped>
.quiz-timer {
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #fff;
  white-space: nowrap;
}

.quiz-timer__total {
  color: var(--muted);
  font-size: 0.85rem;
}

.quiz-timer--urgent {
  border-color: var(--red);
  color: var(--red);
}
</style>
