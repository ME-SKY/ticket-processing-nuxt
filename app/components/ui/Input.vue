<template>
  <div class="input-wrapper">
    <input v-model="localValue" :class="[{ invalid: !isValid, changed: isChanged }, 'input']" type="text" />
    <button v-if="isChanged" class="reset-btn" @click="resetToDefault" aria-label="Сбросить значение">
      <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M0.164715 0.16479C0.384364 -0.0549008 0.74052 -0.0549342 0.96021 0.164715L4.56225 3.76608L8.16429 0.164715C8.38398 -0.0549342 8.74014 -0.0549008 8.95979 0.16479C9.17943 0.38448 9.1794 0.740636 8.95971 0.960285L5.35782 4.5615L8.95971 8.16271C9.1794 8.38236 9.17943 8.73852 8.95979 8.95821C8.74014 9.1779 8.38398 9.17793 8.16429 8.95829L4.56225 5.35692L0.96021 8.95829C0.74052 9.17793 0.384364 9.1779 0.164715 8.95821C-0.0549342 8.73852 -0.0549008 8.38236 0.16479 8.16271L3.76668 4.5615L0.16479 0.960285C-0.0549008 0.740636 -0.0549342 0.38448 0.164715 0.16479Z"
          fill="currentColor" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number
  defaultValue: string | number | undefined
  rule?: (val: string) => boolean
}>()

const emit = defineEmits(['update:modelValue'])

const localValue = ref(String(props.modelValue))
const isValid = ref(true)
const isChanged = computed(() => localValue.value !== String(props.defaultValue))

watch(localValue, (v) => {
  if (props.rule) {
    isValid.value = props.rule(v)
  }
  emit('update:modelValue', v)
})

watch(
  () => props.modelValue,
  (newVal) => {
    localValue.value = String(newVal)
  }
)

function resetToDefault() {
  emit('update:modelValue', props.defaultValue)
}
</script>

<style scoped lang="scss">
.input-wrapper {
  position: relative;
  width: 100%;
}

.input {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 30px 0 12px;
  line-height: 34px;
  width: 100%;
  color: #4e4e4e;
  transition: color 0.2s ease;

  &.changed {
    color: #333;
  }

}

.reset-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 18px;
  width: 18px;
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: #a7a5a5; // исходный цвет крестика
  transition: color 0.2s ease;

  &:hover {
    color: #333; // крестик темнеет при наведении
  }

  svg {
    display: block;
    width: 10px;
    height: 10px;
  }
}

.invalid {
  border-color: #e74c3c;

  &:focus-visible {
    outline: none;
    outline-offset: 0;
  }
}

:focus-visible {
  outline: 1px solid #434242;
  outline-offset: 0;
}
</style>
