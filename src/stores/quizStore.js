// Store pre práve prebiehajúci kvíz
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { prepareQuestions, getCategoryById } from '@/services/quizService'
import { usePlayerStore } from './playerStore'
import { useResultsStore } from './resultsStore'

export const useQuizStore = defineStore('quiz', () => {
  // --- state ---
  const categoryId = ref(null)
  const questions = ref([])
  const currentIndex = ref(0)
  // pole odpovedí hráča: { questionId, selected (index alebo null pri vypršaní času), correct (boolean) }
  const answers = ref([])
  const startedAt = ref(null)
  const status = ref('idle') // 'idle' | 'playing' | 'finished'
  const lastResultId = ref(null)

  // --- getters ---
  const category = computed(() => getCategoryById(categoryId.value))
  const currentQuestion = computed(() => questions.value[currentIndex.value] ?? null)
  const totalQuestions = computed(() => questions.value.length)
  const isLastQuestion = computed(() => currentIndex.value === totalQuestions.value - 1)
  const currentAnswer = computed(() => answers.value[currentIndex.value] ?? null)
  const isAnswered = computed(() => currentAnswer.value !== null)
  const score = computed(() => answers.value.filter((answer) => answer.correct).length)
  const percent = computed(() =>
    totalQuestions.value === 0 ? 0 : Math.round((score.value / totalQuestions.value) * 100),
  )

  // --- actions ---
  function startQuiz(newCategoryId) {
    const player = usePlayerStore()
    categoryId.value = newCategoryId
    questions.value = prepareQuestions(newCategoryId, player.questionCount)
    currentIndex.value = 0
    answers.value = []
    startedAt.value = Date.now()
    status.value = 'playing'
  }

  // selectedIndex = null znamená, že hráčovi vypršal čas
  function answerQuestion(selectedIndex) {
    if (status.value !== 'playing' || isAnswered.value) return
    const question = currentQuestion.value
    answers.value.push({
      questionId: question.id,
      selected: selectedIndex,
      correct: selectedIndex === question.correct,
    })
  }

  function nextQuestion() {
    if (!isAnswered.value) return
    if (isLastQuestion.value) {
      finishQuiz()
    } else {
      currentIndex.value++
    }
  }

  function finishQuiz() {
    const player = usePlayerStore()
    const results = useResultsStore()
    const result = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      player: player.displayName,
      categoryId: categoryId.value,
      categoryName: category.value?.name ?? '',
      score: score.value,
      total: totalQuestions.value,
      percent: percent.value,
      durationSec: Math.round((Date.now() - startedAt.value) / 1000),
      date: new Date().toISOString(),
    }
    results.addResult(result)
    lastResultId.value = result.id
    status.value = 'finished'
  }

  function resetQuiz() {
    categoryId.value = null
    questions.value = []
    currentIndex.value = 0
    answers.value = []
    startedAt.value = null
    status.value = 'idle'
  }

  return {
    categoryId,
    questions,
    currentIndex,
    answers,
    startedAt,
    status,
    lastResultId,
    category,
    currentQuestion,
    totalQuestions,
    isLastQuestion,
    currentAnswer,
    isAnswered,
    score,
    percent,
    startQuiz,
    answerQuestion,
    nextQuestion,
    finishQuiz,
    resetQuiz,
  }
})
