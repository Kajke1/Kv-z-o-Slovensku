// Composable pre odpočítavanie času (Composition API).
// Dá sa použiť v ľubovoľnom komponente: const { remaining, start, stop } = useCountdown(20, onTimeout)
import { ref, onUnmounted } from 'vue'

export function useCountdown(seconds, onFinish) {
  const remaining = ref(seconds)
  const running = ref(false)
  let intervalId = null

  function stop() {
    running.value = false
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function start() {
    stop()
    remaining.value = seconds
    running.value = true
    intervalId = setInterval(() => {
      remaining.value--
      if (remaining.value <= 0) {
        stop()
        onFinish()
      }
    }, 1000)
  }

  // pri opustení stránky časovač vždy zastavíme, aby nebežal v pozadí
  onUnmounted(stop)

  return { remaining, running, start, stop }
}
