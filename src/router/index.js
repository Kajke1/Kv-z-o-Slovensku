import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useQuizStore } from '@/stores/quizStore'
import { getCategoryById } from '@/services/quizService'

// Hash história (/#/kategorie) – na GitHub Pages funguje bez ďalšieho nastavovania servera,
// aj pri obnovení stránky (F5) na podstránke.
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Domov' },
  },
  {
    path: '/kategorie',
    name: 'categories',
    // lazy loading – podstránka sa stiahne až keď ju používateľ otvorí
    component: () => import('@/views/CategoriesView.vue'),
    meta: { title: 'Kategórie' },
  },
  {
    path: '/kviz/:categoryId',
    name: 'quiz',
    component: () => import('@/views/QuizView.vue'),
    props: true, // parameter z URL príde do komponentu ako prop
    meta: { title: 'Kvíz' },
    beforeEnter: (to) => {
      if (!getCategoryById(to.params.categoryId)) {
        return { name: 'not-found', params: { pathMatch: to.path.substring(1).split('/') } }
      }
      return true
    },
  },
  {
    path: '/vysledok',
    name: 'result',
    component: () => import('@/views/ResultView.vue'),
    meta: { title: 'Výsledok' },
    beforeEnter: () => {
      // na výsledok sa dá ísť iba po dokončení kvízu
      const quiz = useQuizStore()
      return quiz.status === 'finished' ? true : { name: 'home' }
    },
  },
  {
    path: '/rebricek',
    name: 'leaderboard',
    component: () => import('@/views/LeaderboardView.vue'),
    meta: { title: 'Rebríček' },
  },
  {
    path: '/o-slovensku',
    name: 'slovakia',
    component: () => import('@/views/SlovakiaView.vue'),
    meta: { title: 'O Slovensku' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Stránka nenájdená' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title ?? ''} | Kvíz o Slovensku`
})

export default router
