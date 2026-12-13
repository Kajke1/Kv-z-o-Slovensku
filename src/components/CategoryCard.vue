<script setup>
// Kartička kategórie – zobrazí údaje cez props a pri kliknutí pošle udalosť `select` rodičovi
defineProps({
  category: {
    type: Object,
    required: true,
  },
  questionCount: {
    type: Number,
    required: true,
  },
  bestPercent: {
    type: Number,
    default: null,
  },
})

const emit = defineEmits(['select'])
</script>

<template>
  <article class="category-card">
    <h3 class="category-card__title">
      {{ category.name }}
    </h3>
    <p class="category-card__description">
      {{ category.description }}
    </p>
    <p class="category-card__meta">
      {{ questionCount }} otázok
      <template v-if="bestPercent !== null">
        · najlepšie <strong>{{ bestPercent }} %</strong>
      </template>
    </p>
    <button
      type="button"
      class="category-card__button"
      @click="emit('select', category.id)"
    >
      Hrať
    </button>
  </article>
</template>

<style scoped>
.category-card {
  display: flex;
  flex-direction: column;
  padding: 1rem 1.1rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.category-card__title {
  margin: 0 0 0.3rem;
  color: var(--blue);
}

.category-card__description {
  flex-grow: 1;
  margin: 0 0 0.5rem;
}

.category-card__meta {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.category-card__button {
  align-self: flex-start;
  padding: 0.45rem 1.2rem;
  border: none;
  border-radius: var(--radius);
  background: var(--blue);
  color: #fff;
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

.category-card__button:hover {
  background: var(--blue-dark);
}
</style>
