<script setup>
// Karta s otázkou. Komponent nemení stav aplikácie sám – iba pošle udalosť `answer`
// a rodič (QuizView) zavolá akciu v Pinia store. (props dole, emit hore)
import { computed } from 'vue'
import AnswerOption from './AnswerOption.vue'

const props = defineProps({
  question: {
    type: Object,
    required: true,
  },
  number: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
  // odpoveď hráča: null = ešte neodpovedal, inak objekt { selected, correct }
  answer: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['answer'])

const LETTERS = ['A', 'B', 'C', 'D']

const isAnswered = computed(() => props.answer !== null)
const timedOut = computed(() => isAnswered.value && props.answer.selected === null)

function optionState(index) {
  if (!isAnswered.value) return 'idle'
  if (index === props.question.correct) return 'correct'
  if (index === props.answer.selected) return 'wrong'
  return 'dimmed'
}
</script>

<template>
  <section class="question-card">
    <p class="question-card__counter">
      Otázka {{ number }} / {{ total }}
    </p>
    <h2 class="question-card__question">
      {{ question.question }}
    </h2>

    <div class="question-card__answers">
      <AnswerOption
        v-for="(text, index) in question.answers"
        :key="text"
        :text="text"
        :letter="LETTERS[index]"
        :state="optionState(index)"
        :disabled="isAnswered"
        @choose="emit('answer', index)"
      />
    </div>

    <div
      v-if="isAnswered"
      class="question-card__feedback"
      :class="answer.correct ? 'question-card__feedback--ok' : 'question-card__feedback--bad'"
    >
      <strong v-if="answer.correct">Správne.</strong>
      <strong v-else-if="timedOut">Čas vypršal.</strong>
      <strong v-else>Nesprávne.</strong>
      <p>{{ question.fact }}</p>
    </div>
  </section>
</template>

<style scoped>
.question-card {
  padding: 1.25rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.question-card__counter {
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.question-card__question {
  margin: 0 0 1rem;
}

.question-card__answers {
  display: grid;
  gap: 0.5rem;
}

.question-card__feedback {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid;
}

.question-card__feedback p {
  margin: 0.25rem 0 0;
}

.question-card__feedback--ok {
  border-color: var(--green);
  background: var(--green-light);
}

.question-card__feedback--bad {
  border-color: var(--red);
  background: var(--red-light);
}
</style>
