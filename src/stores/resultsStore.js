// Store pre históriu výsledkov a rebríček (ukladá sa do localStorage)
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { loadState, saveState } from '@/services/storageService'

const MAX_HISTORY = 100

export const useResultsStore = defineStore('results', () => {
  // --- state ---
  const history = ref(loadState('results', []))

  // --- getters ---
  // rebríček: najprv podľa percent, pri zhode rýchlejší čas vyhráva
  const leaderboard = computed(() =>
    [...history.value].sort((a, b) => b.percent - a.percent || a.durationSec - b.durationSec),
  )

  const totalGames = computed(() => history.value.length)

  const averagePercent = computed(() => {
    if (history.value.length === 0) return 0
    const sum = history.value.reduce((acc, result) => acc + result.percent, 0)
    return Math.round(sum / history.value.length)
  })

  const bestPercent = computed(() =>
    history.value.reduce((best, result) => Math.max(best, result.percent), 0),
  )

  const lastResult = computed(() => history.value[0] ?? null)

  // najlepší výsledok v danej kategórii (použité na kartičkách kategórií)
  function bestForCategory(categoryId) {
    return history.value
      .filter((result) => result.categoryId === categoryId)
      .reduce((best, result) => Math.max(best, result.percent), null)
  }

  // --- actions ---
  function addResult(result) {
    history.value.unshift(result)
    if (history.value.length > MAX_HISTORY) {
      history.value.length = MAX_HISTORY
    }
  }

  function clearHistory() {
    history.value = []
  }

  watch(history, (value) => saveState('results', value), { deep: true })

  return {
    history,
    leaderboard,
    totalGames,
    averagePercent,
    bestPercent,
    lastResult,
    bestForCategory,
    addResult,
    clearHistory,
  }
})
