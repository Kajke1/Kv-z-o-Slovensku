<script setup>
// Tabuľka výsledkov – použitá v rebríčku aj na domovskej stránke (posledné hry)
import { computed } from 'vue'

const props = defineProps({
  results: {
    type: Array,
    required: true,
  },
  limit: {
    type: Number,
    default: 0,
  },
  showRank: {
    type: Boolean,
    default: true,
  },
  highlightId: {
    type: String,
    default: null,
  },
})

const visibleResults = computed(() => (props.limit > 0 ? props.results.slice(0, props.limit) : props.results))

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric' })
}

function formatDuration(seconds) {
  const min = Math.floor(seconds / 60)
  const sec = String(seconds % 60).padStart(2, '0')
  return `${min}:${sec}`
}
</script>

<template>
  <div class="score-table">
    <p
      v-if="visibleResults.length === 0"
      class="score-table__empty"
    >
      Zatiaľ tu nie sú žiadne výsledky.
    </p>
    <table v-else>
      <thead>
        <tr>
          <th v-if="showRank">
            #
          </th>
          <th>Hráč</th>
          <th>Kategória</th>
          <th>Skóre</th>
          <th>Čas</th>
          <th>Dátum</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(result, index) in visibleResults"
          :key="result.id"
          :class="{ 'score-table__row--highlight': result.id === highlightId }"
        >
          <td v-if="showRank">
            {{ index + 1 }}.
          </td>
          <td class="score-table__player">
            {{ result.player }}
          </td>
          <td>{{ result.categoryName }}</td>
          <td>
            <strong>{{ result.percent }} %</strong>
            <small> ({{ result.score }}/{{ result.total }})</small>
          </td>
          <td>{{ formatDuration(result.durationSec) }}</td>
          <td>{{ formatDate(result.date) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.score-table {
  overflow-x: auto;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.5rem 0.75rem;
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--border);
}

th {
  background: #f0f1f3;
  font-size: 0.9rem;
}

tbody tr:last-child td {
  border-bottom: none;
}

.score-table__row--highlight {
  background: #fff8d6;
}

.score-table__empty {
  margin: 0;
  padding: 1rem;
  color: var(--muted);
}

small {
  color: var(--muted);
}
</style>
