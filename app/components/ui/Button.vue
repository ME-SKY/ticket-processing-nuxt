<template>
  <button
    class="ui-button"
    :class="[
      `ui-button--${color || 'primary'}`,
      { 'ui-button--disabled': disabled },
      className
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
  className?: string
}>()
</script>

<style lang="scss">
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  // min-height: 36px;
  // min-width: 114px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  line-height: 130%;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &--primary {
    background-color: #FF7D00; // оранжевый как в макете
    color: #fff;
    font-weight: 600;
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
