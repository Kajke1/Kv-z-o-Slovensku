<script setup>
import { computed } from 'vue'
import { useQuizStore } from '@/stores/quizStore'
import { useResultsStore } from '@/stores/resultsStore'
import { getRating } from '@/services/quizService'
import BaseButton from '@/components/BaseButton.vue'
import StatCard from '@/components/StatCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import AnswerReview from '@/components/AnswerReview.vue'

const quiz = useQuizStore()
const results = useResultsStore()

const rating = computed(() => getRating(quiz.percent))
const wrongCount = computed(() => quiz.totalQuestions - quiz.score)
const durationSec = computed(() => results.lastResult?.durationSec ?? 0)
</script>

<template>
  <div class="container container--narrow">
    <section class="result box">
      <h1 class="result__title">
        Výsledok: {{ quiz.score }} z {{ quiz.totalQuestions }} ({{ quiz.percent }} %)
      </h1>
      <p class="result__rating">
        <strong>{{ rating.title }}.</strong> {{ rating.text }}
      </p>
      <p class="result__category">
        Kategória: {{ quiz.category.name }}
      </p>
      <ProgressBar
        :value="quiz.score"
        :max="quiz.totalQuestions"
      />
      <div class="actions result__actions">
        <BaseButton :to="{ name: 'quiz', params: { categoryId: quiz.categoryId } }">
          Hrať znova
        </BaseButton>
        <BaseButton
          variant="secondary"
          :to="{ name: 'categories' }"
        >
          Iná kategória
        </BaseButton>
        <BaseButton
          variant="ghost"
          :to="{ name: 'leaderboard' }"
        >
          Rebríček
        </BaseButton>
      </div>
    </section>

    <div class="grid grid--stats result__stats">
      <StatCard
        label="Správne odpovede"
        :value="quiz.score"
      />
      <StatCard
        label="Nesprávne odpovede"
        :value="wrongCount"
      />
      <StatCard
        label="Celkový čas"
        :value="`${durationSec} s`"
      />
    </div>

    <h2 class="section-title">
      Prehľad odpovedí
    </h2>
    <AnswerReview
      :questions="quiz.questions"
      :answers="quiz.answers"
    />
  </div>
</template>

<style scoped>
.result__title {
  margin: 0 0 0.5rem;
}

.result__rating,
.result__category {
  margin: 0 0 0.5rem;
}

.result__category {
  color: var(--muted);
}

.result__actions {
  margin-top: 1.25rem;
}

.result__stats {
  margin-top: 1rem;
}
</style>
