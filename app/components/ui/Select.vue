<template>
  <div class="select-wrapper" ref="wrapper" @click="toggle">
    <div class="selected" :class="{ open, invalid: error, changed }" @blur="handleBlur">
      {{ displayValue }}
      <span class="arrow">
        <IconsChevronDown />
      </span>
    </div>

    <transition name="fade">
      <ul 
        v-if="open" 
        class="dropdown" 
        :class="{ 'dropdown-top': openTop }"
        ref="dropdown"
      >
        <li v-for="opt in options" :key="opt" @click.stop="select(opt)" :class="{ active: opt === modelValue }">
          {{ opt }}
          <span v-if="opt === modelValue" class="checkmark">
            <IconsCheck />
          </span>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string | null
  options: string[]
  changed?: boolean
  error?: boolean
}>()

const emit = defineEmits(['update:modelValue', 'blur'])

const open = ref(false)
const wrapper = ref<HTMLElement | null>(null)
const dropdown = ref<HTMLElement | null>(null)
const openTop = ref(false)

const displayValue = computed(() => {
  return props.modelValue || 'Выберите'
})

const changed = computed(() => {
  return props.changed || false
})

function calculateDropdownPosition() {
  if (!wrapper.value || !dropdown.value) return
  
  const wrapperRect = wrapper.value.getBoundingClientRect()
  const dropdownHeight = dropdown.value.offsetHeight
  const spaceBelow = window.innerHeight - wrapperRect.bottom
  const spaceAbove = wrapperRect.top
  
  openTop.value = spaceBelow < dropdownHeight + 20 && spaceAbove > dropdownHeight + 20
}

function toggle() {
  open.value = !open.value
  if (open.value) {
    nextTick(() => {
      calculateDropdownPosition()
    })
  }
}

function select(opt: string) {
  emit('update:modelValue', opt)
  open.value = false
  emit('blur')
}

function handleBlur() {
  emit('blur')
}

function handleClickOutside(e: MouseEvent) {
  if (wrapper.value && !wrapper.value.contains(e.target as Node)) {
    open.value = false
    emit('blur')
  }
}

function handleResize() {
  if (open.value) {
    calculateDropdownPosition()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleResize, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleResize, true)
})
</script>

<style scoped lang="scss">
.select-wrapper {
  position: relative;
  width: 100%;
  cursor: pointer;
}

.selected {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 8px 8px 8px 12px;
  color: #4e4e4e;
  transition: color 0.2s ease;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 36px;

  &.changed {
    color: #333;
  }

  &.invalid {
    border-color: #e74c3c;
  }

  &.open {
    border-color: #434242;
  }

  .arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    transition: transform 0.2s ease;
  }

  &.open .arrow {
    transform: rotate(-180deg);
  }
}

.dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  list-style: none;
  padding: 8px;
  z-index: 1000;

  &.dropdown-top {
    top: auto;
    bottom: calc(100% + 8px);
  }

  li {
    border-radius: 6px;
    height: 40px;
    padding: 8px 8px 8px 12px;
    font-size: 14px;
    color: #333;
    display: flex;
    justify-content: space-between;
    align-items: center;

    &:hover {
      background: #f7f7f7;
    }

    &.active {
      color: #f97316;
      font-weight: 500;
    }

    .checkmark {
      width: 20px;
      height: 20px;
      color: #f97316;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>