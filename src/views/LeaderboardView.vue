<script setup>
import { ref, computed } from 'vue'
import { useResultsStore } from '@/stores/resultsStore'
import { useQuizStore } from '@/stores/quizStore'
import { allCategories } from '@/data/categories'
import ScoreTable from '@/components/ScoreTable.vue'
import BaseButton from '@/components/BaseButton.vue'

const results = useResultsStore()
const quiz = useQuizStore()

const selectedCategory = ref('all')
const confirmingClear = ref(false)

const filteredResults = computed(() =>
  selectedCategory.value === 'all'
    ? results.leaderboard
    : results.leaderboard.filter((result) => result.categoryId === selectedCategory.value),
)

function clearAll() {
  results.clearHistory()
  confirmingClear.value = false
}
</script>

<template>
  <div class="container">
    <h1 class="page-title">
      Rebríček
    </h1>
    <p class="page-subtitle">
      Výsledky sú zoradené podľa úspešnosti. Pri rovnakom výsledku je vyššie ten, kto bol rýchlejší.
    </p>

    <div class="leaderboard__toolbar">
      <label class="leaderboard__filter">
        <span>Kategória:</span>
        <select v-model="selectedCategory">
          <option value="all">Všetky kategórie</option>
          <option
            v-for="category in allCategories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </option>
        </select>
      </label>

      <div
        v-if="results.totalGames > 0"
        class="actions"
      >
        <BaseButton
          v-if="!confirmingClear"
          variant="ghost"
          @click="confirmingClear = true"
        >
          Vymazať históriu
        </BaseButton>
        <template v-else>
          <span class="leaderboard__confirm">Naozaj vymazať všetky výsledky?</span>
          <BaseButton
            variant="danger"
            @click="clearAll"
          >
            Áno, vymazať
          </BaseButton>
          <BaseButton
            variant="secondary"
            @click="confirmingClear = false"
          >
            Zrušiť
          </BaseButton>
        </template>
      </div>
    </div>

    <ScoreTable
      :results="filteredResults"
      :highlight-id="quiz.lastResultId"
    />
  </div>
</template>

<style scoped>
.leaderboard__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.leaderboard__filter {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.leaderboard__filter select {
  padding: 0.4rem 0.5rem;
  border: 1px solid #b9bec6;
  border-radius: var(--radius);
  background: #fff;
  font: inherit;
}

.leaderboard__confirm {
  align-self: center;
  color: var(--red);
}
</style>
