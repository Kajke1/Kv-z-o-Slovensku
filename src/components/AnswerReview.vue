<script setup>
// Prehľad všetkých otázok po skončení kvízu – ktorá odpoveď bola správna a čo hráč zvolil
defineProps({
  questions: {
    type: Array,
    required: true,
  },
  answers: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <ol class="answer-review">
    <li
      v-for="(question, index) in questions"
      :key="question.id"
      class="answer-review__item"
      :class="answers[index]?.correct ? 'answer-review__item--ok' : 'answer-review__item--bad'"
    >
      <span class="answer-review__number">{{ index + 1 }}.</span>
      <div>
        <p class="answer-review__question">
          {{ question.question }}
        </p>
        <p class="answer-review__detail">
          Správna odpoveď: <strong>{{ question.answers[question.correct] }}</strong>
        </p>
        <p
          v-if="!answers[index]?.correct"
          class="answer-review__detail"
        >
          Tvoja odpoveď:
          <strong v-if="answers[index]?.selected != null">{{ question.answers[answers[index].selected] }}</strong>
          <em v-else>čas vypršal</em>
        </p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.answer-review {
  margin: 0;
  padding: 0;
  list-style: none;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.answer-review__item {
  display: flex;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid;
  border-bottom: 1px solid var(--border);
}

.answer-review__item:last-child {
  border-bottom: none;
}

.answer-review__item--ok {
  border-left-color: var(--green);
}

.answer-review__item--bad {
  border-left-color: var(--red);
}

.answer-review__number {
  font-weight: bold;
  color: var(--muted);
}

.answer-review__question {
  margin: 0 0 0.2rem;
  font-weight: bold;
}

.answer-review__detail {
  margin: 0;
  font-size: 0.95rem;
}
</style>
