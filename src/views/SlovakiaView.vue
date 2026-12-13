<script setup>
// Základné údaje o Slovensku (overené k decembru 2026)
const facts = [
  { label: 'Hlavné mesto', value: 'Bratislava' },
  { label: 'Rozloha', value: '49 035 km²' },
  { label: 'Počet obyvateľov', value: 'približne 5,4 milióna (5 409 407 ku koncu roka 2025)' },
  { label: 'Úradný jazyk', value: 'slovenčina' },
  { label: 'Mena', value: 'euro (od 1. 1. 2009)' },
  { label: 'Vznik republiky', value: '1. januára 1993' },
  { label: 'Členstvo', value: 'NATO a EÚ od roku 2004, Schengen od 21. 12. 2007' },
  { label: 'Susedné štáty', value: 'Česko, Poľsko, Ukrajina, Maďarsko, Rakúsko' },
  { label: 'Najvyšší bod', value: 'Gerlachovský štít (približne 2 655 m n. m.)' },
  { label: 'Najnižší bod', value: 'Bodrog pri Kline nad Bodrogom (94,3 m n. m.)' },
  { label: 'Najdlhšia rieka', value: 'Váh' },
]

const regions = [
  'Bratislavský',
  'Trnavský',
  'Trenčiansky',
  'Nitriansky',
  'Žilinský',
  'Banskobystrický',
  'Prešovský',
  'Košický',
]

const unescoSites = [
  { name: 'Banská Štiavnica a technické pamiatky okolia', year: 1993 },
  { name: 'Levoča, Spišský hrad a pamiatky okolia', year: 1993 },
  { name: 'Rezervácia ľudovej architektúry Vlkolínec', year: 1993 },
  { name: 'Jaskyne Slovenského krasu a Aggtelekského krasu', year: 1995 },
  { name: 'Historické jadro mesta Bardejov', year: 2000 },
  { name: 'Staré bukové lesy a bukové pralesy Karpát', year: 2007 },
  { name: 'Drevené chrámy v slovenskej časti Karpatského oblúka', year: 2008 },
  { name: 'Hranice Rímskej ríše – Dunajský limes', year: 2021 },
]
</script>

<template>
  <div class="container container--narrow">
    <h1 class="page-title">
      O Slovensku
    </h1>
    <p class="page-subtitle">
      Pár základných údajov – niektoré sa ti môžu hodiť aj v kvíze.
    </p>

    <section class="box">
      <h2>Základné údaje</h2>
      <table class="facts">
        <tbody>
          <tr
            v-for="fact in facts"
            :key="fact.label"
          >
            <th>{{ fact.label }}</th>
            <td>{{ fact.value }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="box slovakia__section">
      <h2>Kraje ({{ regions.length }})</h2>
      <p>{{ regions.join(', ') }}</p>
    </section>

    <section class="box slovakia__section">
      <h2>Svetové dedičstvo UNESCO ({{ unescoSites.length }} lokalít)</h2>
      <ul class="unesco">
        <li
          v-for="site in unescoSites"
          :key="site.name"
        >
          {{ site.name }} <span class="unesco__year">({{ site.year }})</span>
        </li>
      </ul>
    </section>

    <p class="slovakia__source">
      Zdroje: Štatistický úrad SR, Eurostat, UNESCO, slovakia.travel.
    </p>
  </div>
</template>

<style scoped>
.slovakia__section {
  margin-top: 1rem;
}

.slovakia__section p {
  margin: 0;
}

.facts {
  width: 100%;
  border-collapse: collapse;
}

.facts th,
.facts td {
  padding: 0.45rem 0;
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}

.facts tr:last-child th,
.facts tr:last-child td {
  border-bottom: none;
}

.facts th {
  width: 40%;
  padding-right: 1rem;
  color: var(--muted);
  font-weight: normal;
}

.unesco {
  margin: 0;
  padding-left: 1.25rem;
}

.unesco li + li {
  margin-top: 0.3rem;
}

.unesco__year {
  color: var(--muted);
}

.slovakia__source {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: var(--muted);
}
</style>
