<script setup>
import { useRouter } from 'vue-router'
import { allCategories } from '@/data/categories'
import { countQuestions } from '@/services/quizService'
import { usePlayerStore } from '@/stores/playerStore'
import { useResultsStore } from '@/stores/resultsStore'
import CategoryCard from '@/components/CategoryCard.vue'

const router = useRouter()
const player = usePlayerStore()
const results = useResultsStore()

// v kvíze bude toľko otázok, koľko si hráč nastavil, najviac však koľko ich kategória má
function questionsInQuiz(categoryId) {
  return Math.min(countQuestions(categoryId), player.questionCount)
}

function startQuiz(categoryId) {
  router.push({ name: 'quiz', params: { categoryId } })
}
</script>

<template>
  <div class="container">
    <h1 class="page-title">
      Vyber si kategóriu
    </h1>
    <p class="page-subtitle">
      Otázky aj odpovede sa zakaždým zamiešajú, takže kvíz sa dá hrať opakovane.
    </p>

    <div class="grid grid--3">
      <CategoryCard
        v-for="category in allCategories"
        :key="category.id"
        :category="category"
        :question-count="questionsInQuiz(category.id)"
        :best-percent="results.bestForCategory(category.id)"
        @select="startQuiz"
      />
    </div>
  </div>
</template>
