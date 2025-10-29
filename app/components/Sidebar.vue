<!-- components/Sidebar.vue -->
<template>
  <div :class="['sidebar', { open: isOpen }]">
    <button
      class="toggle"
      @click="toggleMenu"
      :aria-label="isOpen ? 'Закрыть меню' : 'Открыть меню'"
    >
      <IconsArrow v-if="isOpen" />
      <IconsArrow v-else />
    </button>

    <nav class="menu">
      <button class="item active">
        <IconsTickets />
        <span v-if="isOpen">Заявки</span>
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import IconTickets from '~/components/icons/Tickets.vue'
// import IconArrowLeft from '~/components/icons/IconArrowLeft.vue'
// import IconArrowRight from '~/components/icons/IconArrowRight.vue'

const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<style lang="scss">
.sidebar {
  display: flex;
  flex-direction: column;
  background: #fff;
  width: 70px;
  height: 100%;
  transition: width 0.3s ease;
  box-shadow: 0px 1px 2px 0px rgb(1 1 1 / 22%);
  border-radius: 16px;
  // padding: 16px;
  gap: 20px;
  position: relative;
  overflow: hidden;

  &.open {
    width: 200px;

    .toggle {
      margin: 16px 18px 16px auto;

      svg {
        transform: rotate(180deg);
      }
    }
  }

  .toggle {
    // position: absolute;
    // top: 12px;
    // right: -12px;
    margin: 16px 17px 16px auto;
    background: #fff;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #f0f0f0;
    }

    svg {
      width: 12px;
      height: 12px;
      color: #999;
    }
  }

  .menu {
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: transparent;
    border: none;
    cursor: pointer;
    color: #888;
    font-size: 14px;
    font-weight: 500;
    border-radius: 8px;
    transition: background 0.2s, color 0.2s;

    svg {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: #f97316;
    }

    &:hover {
      background: #fff;
      color: #333;
    }

    &.active {
      background: #fff7ed;
      color: #f97316;
      font-weight: 600;
    }
  }
}
</style>
