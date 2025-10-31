<template>
  <select
    :value="modelValue"
    @change="emit('update:modelValue', $event.target.value)"
    :class="{ invalid: !modelValue }"
    class="select"
  >
    <option value="" disabled>Select</option>
    <option v-for="opt in options" :key="opt" :value="opt">{{ opt }}</option>
  </select>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  options: string[]
}>()

const emit = defineEmits(['update:modelValue'])
</script>

<style scoped lang="scss">
.select {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 8px;
  width: 100%;
}

.invalid {
  border-color: #e74c3c;
}
</style>
