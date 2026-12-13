<script setup>
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter, onBeforeRouteLeave } from 'vue-router'
import { useQuizStore } from '@/stores/quizStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useCountdown } from '@/composables/useCountdown'
import QuestionCard from '@/components/QuestionCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import QuizTimer from '@/components/QuizTimer.vue'
import BaseButton from '@/components/BaseButton.vue'

const props = defineProps({
  categoryId: {
    type: String,
    required: true,
  },
})

const TIME_LIMIT = 20

const router = useRouter()
const quiz = useQuizStore()
const player = usePlayerStore()

// keď vyprší čas, zaznamenáme odpoveď null (= nesprávne)
const timer = useCountdown(TIME_LIMIT, () => quiz.answerQuestion(null))

const answeredCount = computed(() => quiz.answers.length)

function startTimerIfEnabled() {
  if (player.timerEnabled) timer.start()
}

function onAnswer(index) {
  timer.stop()
  quiz.answerQuestion(index)
}

function onNext() {
  quiz.nextQuestion()
  if (quiz.status === 'finished') {
    router.push({ name: 'result' })
  } else {
    startTimerIfEnabled()
  }
}

// klávesové skratky: 1–4 alebo A–D = odpoveď, Enter = ďalšia otázka
function onKeydown(event) {
  if (quiz.status !== 'playing') return
  if (!quiz.isAnswered) {
    const keys = ['1', '2', '3', '4']
    const letters = ['a', 'b', 'c', 'd']
    const index = Math.max(keys.indexOf(event.key), letters.indexOf(event.key.toLowerCase()))
    if (index !== -1 && index < quiz.currentQuestion.answers.length) onAnswer(index)
  } else if (event.key === 'Enter') {
    onNext()
  }
}

// ak sa zmení kategória v URL (napr. "Hrať znova" s inou kategóriou), spustíme nový kvíz
watch(
  () => props.categoryId,
  (categoryId) => {
    quiz.startQuiz(categoryId)
    startTimerIfEnabled()
  },
  { immediate: true },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

// ak hráč odíde uprostred kvízu, rozohraný kvíz zahodíme
onBeforeRouteLeave(() => {
  if (quiz.status === 'playing') quiz.resetQuiz()
})
</script>

<template>
  <div class="container container--narrow">
    <div
      v-if="quiz.currentQuestion"
      class="quiz"
    >
      <div class="quiz__top">
        <div class="quiz__info">
          <p class="quiz__category">
            {{ quiz.category.name }}
          </p>
          <ProgressBar
            :value="answeredCount"
            :max="quiz.totalQuestions"
            :label="`Skóre: ${quiz.score} / ${quiz.totalQuestions}`"
          />
        </div>
        <QuizTimer
          v-if="player.timerEnabled"
          :remaining="timer.remaining.value"
          :total="TIME_LIMIT"
        />
      </div>

      <QuestionCard
        :key="quiz.currentQuestion.id"
        :question="quiz.currentQuestion"
        :number="quiz.currentIndex + 1"
        :total="quiz.totalQuestions"
        :answer="quiz.currentAnswer"
        @answer="onAnswer"
      />

      <div class="quiz__footer">
        <BaseButton
          variant="ghost"
          :to="{ name: 'categories' }"
        >
          Ukončiť kvíz
        </BaseButton>
        <BaseButton
          :disabled="!quiz.isAnswered"
          @click="onNext"
        >
          {{ quiz.isLastQuestion ? 'Zobraziť výsledok' : 'Ďalšia otázka' }}
        </BaseButton>
      </div>
      <p class="quiz__hint">
        Klávesy: 1 – 4 odpoveď, Enter ďalšia otázka.
      </p>
    </div>
  </div>
</template>

<style scoped>
.quiz {
  display: grid;
  gap: 1rem;
}

.quiz__top {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
}

.quiz__info {
  flex-grow: 1;
}

.quiz__category {
  margin: 0 0 0.4rem;
  font-weight: bold;
}

.quiz__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quiz__hint {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}
</style>
