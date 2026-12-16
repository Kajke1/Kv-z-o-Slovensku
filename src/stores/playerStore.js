import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { loadState, saveState } from '@/services/storageService'

export const usePlayerStore = defineStore('player', () => {
  const saved = loadState('player', {})

  const name = ref(saved.name ?? '')
  const timerEnabled = ref(saved.timerEnabled ?? true)
  const questionCount = ref(saved.questionCount ?? 8)

  const hasName = computed(() => name.value.trim().length > 0)
  const displayName = computed(() => (hasName.value ? name.value.trim() : 'Anonym'))

  function setName(newName) {
    name.value = newName
  }

  function setTimerEnabled(value) {
    timerEnabled.value = value
  }

  function setQuestionCount(value) {
    questionCount.value = value
  }

  watch([name, timerEnabled, questionCount], () => {
    saveState('player', {
      name: name.value,
      timerEnabled: timerEnabled.value,
      questionCount: questionCount.value,
    })
  })

  return {
    name,
    timerEnabled,
    questionCount,
    hasName,
    displayName,
    setName,
    setTimerEnabled,
    setQuestionCount,
  }
})
