<script setup>
// Jedna možnosť odpovede. Stav (správna/nesprávna/...) určuje rodič cez prop `state`.
defineProps({
  text: {
    type: String,
    required: true,
  },
  letter: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    default: 'idle',
    validator: (value) => ['idle', 'correct', 'wrong', 'dimmed'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['choose'])
</script>

<template>
  <button
    type="button"
    class="answer-option"
    :class="`answer-option--${state}`"
    :disabled="disabled"
    @click="emit('choose')"
  >
    <span class="answer-option__letter">{{ letter }}</span>
    <span class="answer-option__text">{{ text }}</span>
    <span
      v-if="state === 'correct'"
      class="answer-option__mark"
    >správne</span>
    <span
      v-else-if="state === 'wrong'"
      class="answer-option__mark"
    >tvoja odpoveď</span>
  </button>
</template>

<style scoped>
.answer-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #fff;
  font: inherit;
  text-align: left;
  color: var(--text);
  cursor: pointer;
}

.answer-option:hover:not(:disabled) {
  border-color: var(--blue);
  background: var(--blue-light);
}

.answer-option:disabled {
  cursor: default;
}

.answer-option__letter {
  width: 1.5rem;
  font-weight: bold;
  color: var(--blue);
}

.answer-option__text {
  flex-grow: 1;
}

.answer-option__mark {
  font-size: 0.85rem;
  font-weight: bold;
}

.answer-option--correct {
  border-color: var(--green);
  background: var(--green-light);
}

.answer-option--correct .answer-option__letter,
.answer-option--correct .answer-option__mark {
  color: var(--green);
}

.answer-option--wrong {
  border-color: var(--red);
  background: var(--red-light);
}

.answer-option--wrong .answer-option__letter,
.answer-option--wrong .answer-option__mark {
  color: var(--red);
}

.answer-option--dimmed {
  color: var(--muted);
}
</style>
