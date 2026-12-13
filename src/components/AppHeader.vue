<script setup>
// Hlavička s navigáciou medzi podstránkami (Vue Router)
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'

const player = usePlayerStore()
const menuOpen = ref(false)

const links = [
  { to: { name: 'home' }, label: 'Domov' },
  { to: { name: 'categories' }, label: 'Kategórie' },
  { to: { name: 'leaderboard' }, label: 'Rebríček' },
  { to: { name: 'slovakia' }, label: 'O Slovensku' },
]

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <div class="app-header__stripe" />
    <div class="app-header__inner container">
      <RouterLink
        :to="{ name: 'home' }"
        class="app-header__logo"
        @click="closeMenu"
      >
        Kvíz o Slovensku
      </RouterLink>

      <button
        type="button"
        class="app-header__toggle"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        Menu
      </button>

      <nav
        class="app-header__nav"
        :class="{ 'app-header__nav--open': menuOpen }"
      >
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="app-header__link"
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <span
        v-if="player.hasName"
        class="app-header__player"
      >Hráč: <strong>{{ player.displayName }}</strong></span>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: #fff;
  border-bottom: 1px solid var(--border);
}

/* tenký pruh vo farbách vlajky */
.app-header__stripe {
  height: 4px;
  background: linear-gradient(to bottom, #fff 0 33%, var(--blue) 33% 66%, var(--red) 66%);
}

.app-header__inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 56px;
}

.app-header__logo {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--blue);
  text-decoration: none;
}

.app-header__nav {
  display: flex;
  gap: 1.25rem;
}

.app-header__link {
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
  color: var(--text);
  text-decoration: none;
}

.app-header__link:hover {
  color: var(--blue);
}

.app-header__link.router-link-exact-active {
  border-bottom-color: var(--red);
  color: var(--blue);
  font-weight: bold;
}

.app-header__player {
  margin-left: auto;
  font-size: 0.9rem;
  color: var(--muted);
}

.app-header__toggle {
  display: none;
  margin-left: auto;
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #fff;
  font: inherit;
  cursor: pointer;
}

@media (max-width: 700px) {
  .app-header__inner {
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }

  .app-header__toggle {
    display: block;
  }

  .app-header__nav {
    display: none;
    flex-direction: column;
    gap: 0.25rem;
    width: 100%;
  }

  .app-header__nav--open {
    display: flex;
  }

  .app-header__player {
    width: 100%;
    margin-left: 0;
  }
}
</style>
