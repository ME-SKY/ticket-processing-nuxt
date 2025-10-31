<template>
  <button
    class="ui-button"
    :class="[
      `ui-button--${color}`,
      { 'ui-button--disabled': disabled }
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  color?: 'primary' | 'secondary'
  disabled?: boolean
}>()
</script>

<style scoped lang="scss">
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &--primary {
    background-color: #FF7D00; // оранжевый как в макете
    color: #fff;
    border-color: transparent;

    &:hover {
      background-color: #e87100;
    }

    &:active {
      background-color: #d96500;
    }
  }

  &--secondary {
    background-color: #fff;
    color: #333;
    border: 1px solid #dcdcdc;

    &:hover {
      background-color: #f7f7f7;
    }

    &:active {
      background-color: #ededed;
    }
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
