<script setup>
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <div class="container container--narrow">
    <div class="box">
      <h1>Stránka sa nenašla (404)</h1>
      <p>Táto adresa neexistuje. Skontroluj odkaz alebo sa vráť na úvodnú stránku.</p>
      <BaseButton :to="{ name: 'home' }">
        Späť na úvod
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
h1 {
  margin-top: 0;
}
</style>
