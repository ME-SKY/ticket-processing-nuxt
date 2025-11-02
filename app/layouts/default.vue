<template>
  <div class="layout">
    <aside class="sidebar-navigation">
      <Sidebar :items="sidebarItems" @itemSelected="changeActiveItem"/>
    </aside>
    <main class="content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import IconsTickets from '~/components/icons/Tickets.vue'

const sidebarItems = ref([
  {
    text: 'Заявки',
    icon: IconsTickets,
    active: true
  }
])

function changeActiveItem(itemIndex: number) {
  sidebarItems.value.forEach((item, index) => {
    item.active = index === itemIndex;
  });
}
</script>

<style scoped lang="scss">
.layout {
  display: flex;
  gap: 12px;
  padding: 24px 20px;
  width: 100%;
  min-height: 100vh;
}

.sidebar-navigation {
  flex: 1 1 auto;
}

.content {
  background: #fff;
  box-shadow: 0px 1px 2px 0px rgb(1 1 1 / 22%);
  border-radius: 16px;
  flex: 1 1 100%;
}
</style>
