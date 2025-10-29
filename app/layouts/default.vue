<template>
  <div class="layout">
    <aside class="sidebar-navigation">
      <Sidebar />
    </aside>
    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout {
  display: flex;
  gap: 12px;
  padding: 24px 20px;
  width: 100vw;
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
