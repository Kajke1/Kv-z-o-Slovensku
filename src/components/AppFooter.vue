<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="container">
      © {{ year }} Karol Korňan – semestrálny projekt z predmetu Frontendové technológie, UKF v Nitre
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: 1rem 0;
  border-top: 1px solid var(--border);
  background: #fff;
  font-size: 0.85rem;
  color: var(--muted);
}
</style>
