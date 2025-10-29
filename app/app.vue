<template>
  <!-- <div class="app"> -->
    <NuxtLayout >
      <NuxtPage />
    </NuxtLayout>
  <!-- </div> -->
</template>


<style lang="scss">
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: #F7F7F7;
  margin: 0;
  padding: 0;
}

.app {
  // padding: 24px 20px;
  min-width: 100vw;
  min-height: 100vh;
  // display: flex;
  // flex-flow: row nowrap;
  gap: 12px;
}
</style>