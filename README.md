# 🇸🇰 Kvíz o Slovensku

Semestrálny projekt z predmetu **Frontendové technológie** (UKF v Nitre) – webová aplikácia vo **Vue.js 3**, kde si hráč otestuje vedomosti o Slovensku v šiestich kategóriách.

**Autor:** Karol Korňan

## Funkcie

- 6 kategórií (geografia, história, kultúra a tradície, príroda, šport, gastronómia) + náhodný mix, spolu 48 overených otázok
- náhodné poradie otázok aj odpovedí, po každej odpovedi zaujímavosť
- voliteľný časový limit 20 s na otázku, voľba počtu otázok (5 / 8 / 10)
- výsledok s hodnotením a prehľadom všetkých odpovedí
- rebríček s filtrom podľa kategórie, štatistiky hráča
- ukladanie mena, nastavení a výsledkov do `localStorage`
- klávesové skratky (1–4 / A–D na odpoveď, Enter na ďalšiu otázku)
- stránka so základnými údajmi o Slovensku (kraje, pamiatky UNESCO)
- responzívny dizajn (mobil aj desktop)

## Splnenie požiadaviek

| Požiadavka | Riešenie |
|---|---|
| Podstránky cez Vue Router | 7 ciest: `/`, `/kategorie`, `/kviz/:categoryId`, `/vysledok`, `/rebricek`, `/o-slovensku`, 404 – s route guardmi a lazy loadingom (`src/router/index.js`) |
| State management (Pinia) | `playerStore`, `quizStore`, `resultsStore` v setup (Composition API) štýle (`src/stores/`) |
| Min. 5 znovupoužiteľných komponentov | 14 komponentov v `src/components/` (napr. `BaseButton`, `QuestionCard`, `AnswerOption`, `ScoreTable`, `StatCard`, `CategoryCard`, `ProgressBar`, `QuizTimer`) |
| Bez chýb a varovaní v JS | overené ESLintom (`eslint-plugin-vue`, pravidlá z Vue Style Guide) a v konzole prehliadača |
| Vue 3, HTML5, CSS3 | Vue 3.5, `<script setup>`, vlastné CSS s premennými, bez CSS frameworku |
| Composition API | všetky komponenty, store-y aj composable `useCountdown` |
| props / emit / v-model | dáta idú do komponentov cez props, späť cez `emit`; `PlayerNameInput`, `ToggleSwitch`, `OptionPicker` podporujú `v-model` |
| GitHub Pages | automatický deploy cez GitHub Actions (`.github/workflows/deploy.yml`) |

**Plusové body:** perzistentné úložisko (`localStorage` cez samostatnú `storageService`), princípy SOLID (oddelené služby `quizService` a `storageService`, composable pre časovač, komponenty s jednou zodpovednosťou), optimalizovaná práca s dátami (`computed` gettre, čisté funkcie, lazy loading podstránok).

## Štruktúra projektu

```
src/
├── assets/main.css          # globálne štýly a CSS premenné
├── components/              # znovupoužiteľné komponenty
├── composables/useCountdown.js
├── data/                    # kategórie a otázky
├── router/index.js          # Vue Router
├── services/                # quizService (logika kvízu), storageService (localStorage)
├── stores/                  # Pinia store-y
├── views/                   # podstránky
├── App.vue
└── main.js
```

## Spustenie lokálne

Potrebný je [Node.js](https://nodejs.org/) 20 alebo novší.

```bash
npm install
npm run dev      # vývojový server na http://localhost:5173
npm run build    # produkčný build do priečinka dist/
npm run lint     # kontrola kódu ESLintom
```

## Nasadenie na GitHub Pages

1. Nahraj projekt do repozitára (vetva `main`).
2. Na GitHube otvor **Settings → Pages** a v časti **Build and deployment → Source** zvoľ **GitHub Actions**.
3. Pri každom pushi do `main` sa stránka automaticky zostaví a nasadí. Adresa bude `https://<pouzivatel>.github.io/<nazov-repozitara>/`.

Router používa hash históriu (`/#/kategorie`), takže podstránky fungujú aj po obnovení stránky.

## Zdroje faktov

Fakty v otázkach boli overené z verejných zdrojov, napr. Wikipédia, slovakia.travel, TASR (teraz.sk), Štátna ochrana prírody SR a UNESCO.
