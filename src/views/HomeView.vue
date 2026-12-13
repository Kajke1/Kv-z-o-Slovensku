<script setup>
import { storeToRefs } from 'pinia'
import { usePlayerStore } from '@/stores/playerStore'
import { useResultsStore } from '@/stores/resultsStore'
import BaseButton from '@/components/BaseButton.vue'
import PlayerNameInput from '@/components/PlayerNameInput.vue'
import ToggleSwitch from '@/components/ToggleSwitch.vue'
import OptionPicker from '@/components/OptionPicker.vue'
import StatCard from '@/components/StatCard.vue'
import ScoreTable from '@/components/ScoreTable.vue'

const player = usePlayerStore()
const results = useResultsStore()

// storeToRefs zachová reaktivitu, takže môžeme použiť v-model priamo na stav v store
const { name, timerEnabled, questionCount } = storeToRefs(player)
const { history, totalGames, averagePercent, bestPercent } = storeToRefs(results)

const COUNT_OPTIONS = [5, 8, 10]
</script>

<template>
  <div class="container">
    <h1 class="page-title">
      Kvíz o Slovensku
    </h1>
    <p class="page-subtitle">
      48 otázok zo šiestich oblastí – geografia, história, kultúra, príroda, šport a gastronómia.
      Po každej odpovedi sa dozvieš niečo nové.
    </p>

    <div class="home">
      <form
        class="home__settings box"
        @submit.prevent
      >
        <h2>Nastavenia</h2>
        <PlayerNameInput v-model="name" />
        <OptionPicker
          v-model="questionCount"
          name="question-count"
          label="Počet otázok"
          :options="COUNT_OPTIONS"
        />
        <ToggleSwitch
          v-model="timerEnabled"
          label="Časový limit 20 sekúnd na otázku"
        />
        <div class="actions">
          <BaseButton :to="{ name: 'categories' }">
            Vybrať kategóriu
          </BaseButton>
          <BaseButton
            variant="secondary"
            :to="{ name: 'quiz', params: { categoryId: 'mix' } }"
          >
            Náhodné otázky
          </BaseButton>
        </div>
      </form>

      <div class="home__rules box">
        <h2>Ako to funguje</h2>
        <ol>
          <li>Vyber si kategóriu alebo náhodné otázky.</li>
          <li>Na každú otázku sú 4 možnosti, správna je vždy jedna.</li>
          <li>Odpovedať môžeš myšou alebo klávesmi 1 – 4.</li>
          <li>Na konci uvidíš výsledok a prehľad odpovedí.</li>
        </ol>
        <p class="home__note">
          Meno, nastavenia a výsledky sa ukladajú v tvojom prehliadači.
        </p>
      </div>
    </div>

    <h2 class="section-title">
      Štatistiky
    </h2>
    <div class="grid grid--stats">
      <StatCard
        label="Odohrané kvízy"
        :value="totalGames"
      />
      <StatCard
        label="Priemerná úspešnosť"
        :value="`${averagePercent} %`"
      />
      <StatCard
        label="Najlepší výsledok"
        :value="`${bestPercent} %`"
      />
    </div>

    <h2 class="section-title">
      Posledné hry
    </h2>
    <ScoreTable
      :results="history"
      :limit="5"
      :show-rank="false"
    />
  </div>
</template>

<style scoped>
.home {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 1rem;
  align-items: start;
}

.home__settings {
  display: grid;
  gap: 1rem;
}

.home__settings h2,
.home__rules h2 {
  margin: 0;
}

.home__rules ol {
  margin: 0.75rem 0;
  padding-left: 1.25rem;
}

.home__note {
  margin: 0;
  font-size: 0.9rem;
  color: var(--muted);
}

@media (max-width: 760px) {
  .home {
    grid-template-columns: 1fr;
  }
}
</style>
