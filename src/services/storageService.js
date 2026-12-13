// Služba na prácu s perzistentným úložiskom (localStorage).
// Je oddelená od store-ov (princíp Single Responsibility zo SOLID) –
// ak by sme neskôr chceli ukladať dáta na backend, stačí zmeniť iba tento súbor.

const PREFIX = 'kviz-o-slovensku:'

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    // poškodené dáta alebo nedostupný localStorage -> vrátime predvolenú hodnotu
    return fallback
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // napr. plné úložisko alebo súkromný režim prehliadača – aplikácia funguje ďalej bez uloženia
  }
}

export function removeState(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    // ignorujeme
  }
}
