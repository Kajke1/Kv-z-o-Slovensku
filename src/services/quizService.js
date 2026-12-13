// Čisté (pure) funkcie na prácu s otázkami – nemajú žiadne vedľajšie efekty,
// preto sa ľahko testujú a dajú sa použiť kdekoľvek v aplikácii.
import { questions } from '@/data/questions'
import { allCategories } from '@/data/categories'

// Fisher–Yates zamiešanie – vráti NOVÉ pole, pôvodné nemení
export function shuffle(array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getCategoryById(id) {
  return allCategories.find((category) => category.id === id) ?? null
}

export function getQuestionsByCategory(categoryId) {
  if (categoryId === 'mix') return questions
  return questions.filter((question) => question.category === categoryId)
}

export function countQuestions(categoryId) {
  return getQuestionsByCategory(categoryId).length
}

// Vyberie `count` náhodných otázok a zamieša aj poradie odpovedí.
// Správnu odpoveď si pamätáme cez jej text, takže po zamiešaní prepočítame index.
export function prepareQuestions(categoryId, count) {
  const selected = shuffle(getQuestionsByCategory(categoryId)).slice(0, count)

  return selected.map((question) => {
    const correctText = question.answers[question.correct]
    const answers = shuffle(question.answers)
    return {
      ...question,
      answers,
      correct: answers.indexOf(correctText),
    }
  })
}

// Hodnotenie výsledku podľa percent
export function getRating(percent) {
  if (percent === 100) return { title: 'Výborne, všetko správne', text: 'Si skutočný znalec Slovenska.' }
  if (percent >= 80) return { title: 'Veľmi dobre', text: 'Slovensko poznáš naozaj dobre.' }
  if (percent >= 60) return { title: 'Dobrý výsledok', text: 'Ešte trochu a budeš expert.' }
  if (percent >= 40) return { title: 'Nie je to zlé', text: 'Skús to znova, určite sa zlepšíš.' }
  return { title: 'Skús to znova', text: 'Nabudúce to určite pôjde lepšie.' }
}
