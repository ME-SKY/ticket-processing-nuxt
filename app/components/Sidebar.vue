<template>
  <aside class="sidebar">
    <button @click="toggle" class="toggle">{{ collapsed ? '>' : '<' }}</button>
        <nav v-if="!collapsed">
          <ul>
            <li>
              <NuxtLink to="/">Заявки</NuxtLink>
            </li>
          </ul>
        </nav>
  </aside>
</template>

<script setup lang="ts">

function toggle() {
  collapsed.value = !collapsed.value;
}

const collapsed = ref(false);
</script>

<style module lang="scss">
.sidebar {
  width: 220px;
  padding: 12px;
  background: #f7f7f7;
}

.toggle {
  margin-bottom: 8px
}
</style>