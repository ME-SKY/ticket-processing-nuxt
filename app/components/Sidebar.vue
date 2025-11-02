<template>
  <div :class="['sidebar', { open: isOpen }]">
    <button class="toggle" @click="toggleMenu" :aria-label="isOpen ? 'Закрыть меню' : 'Открыть меню'">
      <IconsChevron />
    </button>

    <nav class="menu">
      <button
        v-for="(item, index) in items"
        :key="index"
        :class="['item', { active: item.active }]"
        @click="selectItem(index)"
      >
        <component :is="item.icon" />
        <span v-if="isOpen">{{ item.text }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface SidebarItem {
  text: string
  icon: Component
  active?: boolean
}

const props = defineProps<{
  items: SidebarItem[]
}>()

const emit = defineEmits<{
  itemSelected: [index: number]
}>()

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const selectItem = (index: number) => {
  emit('itemSelected', index)
}
</script>

<style lang="scss">
.sidebar {
  display: flex;
  flex-direction: column;
  background: #fff;
  width: 68px;
  height: 100%;
  transition: width 0.3s ease;
  box-shadow: 0px 1px 2px 0px rgb(1 1 1 / 22%);
  border-radius: 16px;
  gap: 20px;
  position: relative;
  overflow: hidden;

  &.open {
    width: 280px;

    .toggle {
      margin: 16px 18px 16px auto;

      svg {
        transform: rotate(180deg);
      }
    }

    .item {
      padding: 10px 12px 10px 16px;
      margin: 0;
      background: transparent;
      border: 0;
      border-radius: 0;

      &:hover {
        background: #f8f8f8;
        border: none;
        border-radius: 0;
      }

      svg {
        margin: 4px;
      }

      &.active {
        background: transparent;
        border: none;
        border-radius: 0;

        &:hover {
          background: #f8f8f8;
          border: none;
          border-radius: 0;
        }

        &::after {
          left: 0px;
          top: 0px;
          height: 100%;
        }
      }
    }
  }

  .toggle {
    margin: 16px 16px 16px auto;
    border: 1px solid transparent;
    background: #f7f7f7;
    border: none;
    border-radius: 8px;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      border: 1px solid #dddddd;
      background: #f0f0f0;
    }

    svg {
      width: 12px;
      height: 12px;
      color: #999;
    }
  }

  .menu {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px; 
    margin: 3px 15px; 
    background: #fff; 
    border: 1px solid transparent; 
    cursor: pointer;
    color: #888;
    font-size: 14px;
    font-weight: 500;
    border-radius: 8px;
    transition: background 0.3s, color 0.2s;
    position: relative;

    svg {
      width: 16px;
      height: 16px;
      margin: 2px;
      flex-shrink: 0;
      color: #f97316;
    }

    &:hover {
      border: 1px solid #fc8507;
      color: #333;
    }

    &.active {
      background: #fffcda; 
      color: #f97316;
      font-weight: 500;

      &::after {
        content: '';
        position: absolute;
        left: -16px;
        top: -4px;
        width: 2px;
        background: #f97316;
        height: calc(100% + 8px);
      }
    }
  }
}
</style>
