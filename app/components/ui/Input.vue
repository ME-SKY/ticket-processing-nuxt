<template>
  <input
    v-model="value"
    :class="{ invalid: !isValid }"
    class="input"
    type="text"
  />
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number
  type: 'quantity' | 'price'
  rule: (val: string) => boolean
}>()

const emit = defineEmits(['update:modelValue'])

const value = ref(String(props.modelValue))
const isValid = ref(true)

watch(value, (v) => {
  isValid.value = props.rule(v)
  emit('update:modelValue', v)
})
</script>

<style scoped lang="scss">
.input {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 8px;
  width: 100%;
}

.invalid {
  border-color: #e74c3c;
}
</style>
