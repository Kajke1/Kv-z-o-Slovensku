<script setup>
// Výber jednej z možností (radio tlačidlá) s podporou v-model
defineProps({
  modelValue: {
    type: [String, Number],
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

// posielame pôvodnú hodnotu z poľa options (číslo zostane číslom, nie textom)
function onChange(option) {
  emit('update:modelValue', option)
}
</script>

<template>
  <fieldset class="option-picker">
    <legend class="option-picker__label">
      {{ label }}
    </legend>
    <label
      v-for="option in options"
      :key="option"
      class="option-picker__option"
    >
      <input
        type="radio"
        :name="name"
        :value="option"
        :checked="option === modelValue"
        @change="onChange(option)"
      >
      {{ option }}
    </label>
  </fieldset>
</template>

<style scoped>
.option-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 0;
  padding: 0;
  border: none;
}

.option-picker__label {
  width: 100%;
  margin-bottom: 0.25rem;
  padding: 0;
  font-weight: bold;
}

.option-picker__option {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  cursor: pointer;
}

.option-picker__option input {
  accent-color: var(--blue);
}
</style>
