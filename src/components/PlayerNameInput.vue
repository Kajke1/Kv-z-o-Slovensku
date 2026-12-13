<script setup>
// Vlastný komponent podporujúci v-model (prop modelValue + udalosť update:modelValue)
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: 'Tvoje meno',
  },
  maxlength: {
    type: Number,
    default: 20,
  },
})

const emit = defineEmits(['update:modelValue'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <label class="player-name-input">
    <span class="player-name-input__label">{{ label }}</span>
    <input
      class="player-name-input__field"
      type="text"
      :value="modelValue"
      :maxlength="maxlength"
      placeholder="napr. Janko"
      autocomplete="nickname"
      @input="onInput"
    >
    <small class="player-name-input__hint">Zobrazí sa v rebríčku. Max. {{ maxlength }} znakov.</small>
  </label>
</template>

<style scoped>
.player-name-input {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.player-name-input__label {
  font-weight: bold;
}

.player-name-input__field {
  padding: 0.5rem 0.6rem;
  border: 1px solid #b9bec6;
  border-radius: var(--radius);
  font: inherit;
}

.player-name-input__field:focus {
  outline: 2px solid var(--blue);
  outline-offset: -1px;
}

.player-name-input__hint {
  color: var(--muted);
}
</style>
