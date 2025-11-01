<template>
  <div class="products-layout">
    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.products-layout {
  padding: 24px 20px;
  width: 100%;
  min-height: 100vh;
}

.content {
  background: #fff;
  box-shadow: 0px 1px 2px 0px rgb(1 1 1 / 22%);
  border-radius: 16px;
  width: 100%;
  height: 100%;
}

</style>
