// Zoznam kategórií kvízu. Každá kategória má unikátne id, ktoré sa používa v URL (/kviz/:categoryId).
export const categories = [
  {
    id: 'geografia',
    name: 'Geografia',
    description: 'Vrchy, rieky, plesá a mestá Slovenska.',
  },
  {
    id: 'historia',
    name: 'História',
    description: 'Od Veľkej Moravy po samostatnú Slovenskú republiku.',
  },
  {
    id: 'kultura',
    name: 'Kultúra a tradície',
    description: 'Pamiatky UNESCO, ľudové tradície a osobnosti.',
  },
  {
    id: 'priroda',
    name: 'Príroda',
    description: 'Národné parky, jaskyne, vodopády a zvieratá.',
  },
  {
    id: 'sport',
    name: 'Šport',
    description: 'Olympijskí víťazi a majstri sveta zo Slovenska.',
  },
  {
    id: 'gastronomia',
    name: 'Gastronómia',
    description: 'Halušky, bryndza, korbáčiky a ďalšie dobroty.',
  },
]

// Špeciálna kategória – náhodný mix otázok zo všetkých kategórií
export const mixCategory = {
  id: 'mix',
  name: 'Náhodný mix',
  description: 'Otázky zo všetkých kategórií naraz.',
}

export const allCategories = [...categories, mixCategory]
